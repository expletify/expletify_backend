import { SearchCriteriaRequestDTO } from '@dtos/request/search-criteria.dto';
import { SqlError } from '@types';
import { MatchOn, Operator } from '@utils/enum';
import { BadDataError } from '@utils/errors';
import { FindOptions, Op, ModelCtor, Model, WhereOptions } from 'sequelize';

function convertOrderToSequelizeFormat(
  order: { field: string; direction: string }[] | undefined,
): [string, 'ASC' | 'DESC'][] | undefined {
  return order?.map((item) => [item.field, item.direction]) as [string, 'ASC' | 'DESC'][] | undefined;
}

// Define the SearchCriteria interface based on the given structure
export interface SearchCriteria {
  field: string;
  operator: 'And' | 'Or';
  matchOn: 'Equal' | 'NotEqual' | 'Like' | 'In';
  value: string | string[];
}

export const buildFindOptionsFromCriteria = (
  model: ModelCtor<Model>,
  searchCriteria: SearchCriteriaRequestDTO,
): FindOptions => {
  const modelAttributes = Object.keys(model.rawAttributes);
  const where: WhereOptions = {};

  const andConditions: WhereOptions[] = [];
  const orConditions: WhereOptions[] = [];

  // Iterate over each criterion in the search criteria
  for (const criterion of searchCriteria.criteria) {
    const { field, operator, matchOn, value } = criterion;
    let condition: WhereOptions = {};

    // Check if the field exists in the model's attributes
    if (!modelAttributes.includes(field)) {
      throw new BadDataError(`Field '${field}' does not exist on '${model.name}' or is not available for search.`);
    }

    switch (matchOn) {
      case MatchOn.EQUAL:
        condition = { [field]: value };
        break;
      case MatchOn.NOT_EQUAL:
        condition = { [field]: { [Op.ne]: value } };
        break;
      case MatchOn.GREATER_THAN:
        condition = { [field]: { [Op.gt]: value } };
        break;
      case MatchOn.LESS_THAN:
        condition = { [field]: { [Op.lt]: value } };
        break;
      case MatchOn.LIKE:
        condition = { [field]: { [Op.like]: `%${value}%` } };
        break;
      case MatchOn.IN:
        condition = { [field]: { [Op.in]: value } };
        break;
      default:
        throw new Error(`Unsupported match type: ${matchOn}`);
    }

    // Push conditions into AND or OR arrays based on the operator
    if (operator === Operator.AND) {
      andConditions.push(condition);
    } else if (operator === Operator.OR) {
      orConditions.push(condition);
    }
  }

  if (andConditions.length) {
    //@ts-expect-error [op.and] needed in format for sequelize
    where[Op.and] = andConditions;
  }
  if (orConditions.length) {
    //@ts-expect-error [op.or] needed in format for sequelize
    where[Op.or] = orConditions;
  }

  const findOptions: FindOptions = {
    where: where,
    limit: searchCriteria.limit,
    offset: searchCriteria.offset,
    order: convertOrderToSequelizeFormat(searchCriteria.order),
  };

  return findOptions;
};

// Function to build dynamic find options
export const buildFindOptionsFromModel = <T extends object>(
  model: ModelCtor<Model>,
  filterModel: T,
  excludeProps: (keyof T)[] = [],
): FindOptions => {
  // Get the attributes of the model dynamically
  const modelAttributes = Object.keys(model.rawAttributes);

  const findOptions: FindOptions = {
    where: {} as WhereOptions, // Initialize empty where clause
    attributes: modelAttributes, // Select all attributes from the model
    order: [['createdAt', 'DESC']], // Example: order by createdAt descending
    limit: 10, // Example: limit to 10 results
  };

  // Dynamically add conditions to the where clause based on input

  for (const key of Object.keys(filterModel) as (keyof T)[]) {
    if (!modelAttributes.includes(key as string)) {
      throw new BadDataError(
        `Field '${String(key)}' does not exist on '${model.name}' or is not available for search.`,
      );
    }

    if (modelAttributes.includes(key as string) && !excludeProps.includes(key)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (findOptions.where as any)[key] = filterModel[key];
    }
  }

  return findOptions;
};

export const getSqlError = ({ code, sqlMessage }: SqlError): SqlError => {
  let mysqlError: SqlError = { sqlMessage: 'Unknown db error', mappingStatusCode: 500 };

  switch (code) {
    case 'ER_DUP_ENTRY':
      mysqlError = {
        mappingStatusCode: 400,
        sqlMessage: 'Duplicate entry',
      };
      break;
    case 'ER_BAD_FIELD_ERROR':
      mysqlError = {
        mappingStatusCode: 400,
        sqlMessage: 'Unknown column',
      };
      break;
    case 'ER_PARSE_ERROR':
      mysqlError = {
        mappingStatusCode: 400,
        sqlMessage: 'SQL syntax error',
      };
      break;
    case 'ER_SIGNAL_EXCEPTION':
      mysqlError = {
        mappingStatusCode: 400,
        sqlMessage: 'Invalid operation',
      };
      break;

    default:
      break;
  }

  if (process.env.NODE_ENV === 'development') {
    mysqlError.sqlMessage += `: ${sqlMessage}`;
  }

  return mysqlError;
};
