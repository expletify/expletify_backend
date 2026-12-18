/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import { Model, ModelCtor } from 'sequelize-typescript';
import { CreationAttributes, DestroyOptions, FindOptions, Op, OrderItem, Transaction, UpdateOptions } from 'sequelize';
import { sequelize as seq } from '@data/models';
import { ConflictError, NotFoundError, PrerequisiteMissingError, UnknownError } from '@utils/errors';
import { Result } from '@types';
import { DBError } from '@utils/errors/db.error';
import { getSqlError, isSqlError } from '@utils';
import httpStatus from 'http-status';
import { UserContext } from '@utils/context'; // Update path as necessary
import { AuditModel } from '@data/models/audit/audit.model';
import { TimeStampModel } from '@data/models/audit/timestamp.model';
import { FetchLimit } from '@utils/const';
//import { BulkConflictError } from '@utils/errors/bulk-conflict.error';

export type RepoResult<M> = Result<M | undefined, Error | undefined>;

interface IGenericRepository<M extends Model> {
  create(
    model: M,
    duplicateEntryCriteria?: (model: Partial<M>) => FindOptions,
    addWithAssoc?: string[],
  ): Promise<RepoResult<M>>;
  update(id: string, model: M, duplicateEntryCriteria?: (model: Partial<M>) => FindOptions): Promise<RepoResult<M>>;
  delete(id: string): Promise<RepoResult<boolean>>;
  getAll(reqAssoc: string[], limit: number): Promise<RepoResult<M[]>>;
  getById(id: string, reqAssoc: string[]): Promise<RepoResult<M>>;
  find(findOptions: FindOptions, reqAssoc: string[]): Promise<RepoResult<M[]>>;
  findOne(findOptions: FindOptions, reqAssoc: string[]): Promise<RepoResult<M>>;
}

class GenericRepository<M extends Model> implements IGenericRepository<M> {
  protected modelName: string;

  constructor(private model: ModelCtor<M>) {
    this.modelName = this.model.name;
  }

  get associations(): string[] {
    return Object.keys(this.model.associations);
  }

  private validateAssociations(targetAssociations: string[]) {
    targetAssociations.forEach((assoc) => {
      if (!this.associations.includes(assoc)) {
        throw new PrerequisiteMissingError(`${assoc} does not exist on model.`);
      }
    });
  }

  private applyUserContextFilter(findOptions: FindOptions): void {
    const isAuditModel = this.model.prototype instanceof AuditModel;
    const isTimeStampModel = this.model.prototype instanceof TimeStampModel;

    if (isAuditModel) {
      const createdById = UserContext.userId;
      if (createdById) {
        // Allow if public or created by user
        findOptions.where = {
          ...findOptions.where,
          [Op.or]: [{ createdById }, { isPublic: true }],
        };
      }
    }

    if (isAuditModel || isTimeStampModel) {
      // Add default order by createdAt desc if not already specified
      if (!findOptions.order) {
        findOptions.order = [['createdAt', 'DESC']];
      } else {
        const createdAtIncluded = (findOptions.order as OrderItem[]).some(
          (order) => Array.isArray(order) && order[0] === 'createdAt',
        );
        if (!createdAtIncluded) {
          (findOptions.order as OrderItem[]).push(['createdAt', 'DESC']);
        }
      }
    }
  }

  async transaction<T>(fn: (t: Transaction) => Promise<T>): Promise<T> {
    let ongoingTransaction: Transaction = {} as Transaction;
    try {
      ongoingTransaction = await seq.transaction();
      const result = await fn(ongoingTransaction);
      await ongoingTransaction.commit();
      return result;
    } catch (error) {
      console.error(error);
      await ongoingTransaction.rollback();
      throw error;
    }
  }

  private handleDatabaseError(error: unknown): RepoResult<any> {
    if (isSqlError(error)) {
      const sqlError = getSqlError(error.parent!);
      return Result.fail(
        new DBError(sqlError.sqlMessage, Number(sqlError.mappingStatusCode ?? httpStatus.INTERNAL_SERVER_ERROR)),
      );
    }
    return Result.fail(new UnknownError((error as Error).message));
  }

  async create(
    model: M,
    duplicateEntryCriteria?: (model: Partial<M>) => FindOptions,
    addWithAssoc?: string[],
  ): Promise<RepoResult<M>> {
    try {
      const modelProps = Object.keys(model);

      if (duplicateEntryCriteria) {
        const existingModel = await this.findOne(duplicateEntryCriteria(model));
        if (existingModel.isSuccess) {
          return Result.fail(new ConflictError(`${this.modelName} with criteria already exists`));
        }
      }

      const result = await this.transaction(async (transaction: Transaction) => {
        const createdModel = await this.model.create<M>(model as CreationAttributes<M>, {
          include: addWithAssoc,
          transaction,
        });

        for (const assoc of this.associations) {
          const targetProp = modelProps.find((prop) => prop.replace('Ids', '') === assoc);
          if (targetProp) {
            await createdModel.$add(assoc, model[targetProp as keyof typeof model] as string, { transaction });
          }
        }

        return createdModel;
      });

      return Result.ok(result);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async createBulk(
    models: M[],
    duplicateEntryCriteria?: (model: Partial<M>) => FindOptions,
    addWithAssoc?: string[],
  ): Promise<RepoResult<{ createdModels: M[]; existingModels: M[] }>> {
    try {
      const createdModels: M[] = [];
      const existingModels: M[] = [];

      await this.transaction(async (transaction: Transaction) => {
        for (const model of models) {
          if (duplicateEntryCriteria) {
            const existingModel = await this.findOne(duplicateEntryCriteria(model));
            if (existingModel.isSuccess) {
              existingModels.push(existingModel.value!);
              continue;
            }
          }
          const createdModel = await this.model.create<M>(model as CreationAttributes<M>, {
            include: addWithAssoc,
            transaction,
          });
          createdModels.push(createdModel);
        }
      });
      return Result.ok({ createdModels, existingModels });
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }
  /////

  async update(id: string, updateModel: Partial<M>): Promise<RepoResult<M>> {
    try {
      const fetchOldModel = await this.getById(id);
      if (fetchOldModel.isFailure) {
        return Result.fail(new NotFoundError(`${this.modelName} with id:'${id}' Not Found for update`));
      }

      const result = await this.transaction(async (transaction: Transaction) => {
        await this.model.update(updateModel, { where: { id }, transaction } as UpdateOptions);

        for (const assoc of this.associations) {
          const targetProp = Object.keys(updateModel).find((prop) => prop.replace('Ids', '') === assoc);

          if (targetProp) {
            const modal = await this.model.findByPk(id, { include: assoc });
            await modal!.$set(assoc as keyof M, updateModel[targetProp as keyof typeof updateModel] as string, {
              transaction,
            });
          }
        }
        const updatedModel = await this.getById(id, this.associations, transaction);
        return updatedModel.value!;
      });
      return Result.ok(result);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async updateBulk(updates: { id: string; updateModel: Partial<M> }[]): Promise<RepoResult<number>> {
    try {
      let affectedRows = 0;

      await this.transaction(async (transaction: Transaction) => {
        const updatePromises = updates.map(({ id, updateModel }) => {
          return this.model
            .update(updateModel, { where: { id }, transaction } as UpdateOptions)
            .then(([affectedCount]) => {
              affectedRows += affectedCount;
            });
        });

        await Promise.all(updatePromises);
      });
      return Result.ok(affectedRows);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async delete(id: string): Promise<RepoResult<boolean>> {
    try {
      // Apply user context filter for the delete operation
      const findOptions: FindOptions = { where: { id } };
      this.applyUserContextFilter(findOptions);

      const modelToDelete = await this.model.findOne(findOptions);

      if (!modelToDelete) {
        return Result.fail(new NotFoundError(`${this.modelName} with id:'${id}' not found.`));
      }

      await this.model.destroy({ where: { id } } as DestroyOptions);
      return Result.ok(true);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async getAll(reqAssoc: string[] = [], limit: number): Promise<RepoResult<M[]>> {
    try {
      this.validateAssociations(reqAssoc);
      const findOptions: FindOptions = { include: reqAssoc, limit };

      this.applyUserContextFilter(findOptions);

      const models = await this.model.findAll(findOptions);

      if (!models.length) {
        return Result.fail(new NotFoundError(`${this.modelName} list is empty.`));
      }

      return Result.ok(models);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async getAllWithPagination(
    reqAssoc: string[],
    pageSize: number = FetchLimit,
    offset: number = 0,
  ): Promise<RepoResult<{ items: M[]; totalItems: number }>> {
    try {
      this.validateAssociations(reqAssoc);

      const findOptions: FindOptions = {
        include: reqAssoc,
        limit: pageSize,
        offset: offset,
      };

      this.applyUserContextFilter(findOptions);

      const items = await this.model.findAll(findOptions);

      const totalItems = await this.model.count({
        where: findOptions.where,
      });

      if (!items.length) {
        return Result.fail(new NotFoundError(`${this.modelName} list is empty.`));
      }

      return Result.ok({ items, totalItems });
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async getById(id: string, reqAssoc: string[] = [], transaction?: Transaction): Promise<RepoResult<M>> {
    try {
      this.validateAssociations(reqAssoc);
      const findOptions: FindOptions = { include: reqAssoc, transaction };
      this.applyUserContextFilter(findOptions);
      const model = await this.model.findByPk(id, findOptions);
      if (!model) {
        return Result.fail(new NotFoundError(`${this.modelName} with id:'${id}' Not Found`));
      }
      return Result.ok(model);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async find(findOptions: FindOptions, reqAssoc: string[] = []): Promise<RepoResult<M[]>> {
    try {
      this.validateAssociations(reqAssoc);
      findOptions.include = reqAssoc;
      this.applyUserContextFilter(findOptions);

      const models = await this.model.findAll(findOptions);

      if (!models.length) {
        return Result.fail(new NotFoundError('Search list is empty, try changing search criteria.'));
      }

      return Result.ok(models);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }

  async findOne(findOptions: FindOptions, reqAssoc: string[] = []): Promise<RepoResult<M>> {
    try {
      this.validateAssociations(reqAssoc);
      findOptions.include = reqAssoc;
      this.applyUserContextFilter(findOptions);

      const model = await this.model.findOne(findOptions);

      if (!model) {
        return Result.fail(
          new NotFoundError("We couldn't find any matching data. Please modify your search and try again."),
        );
      }

      return Result.ok(model);
    } catch (error) {
      return this.handleDatabaseError(error);
    }
  }
}

export { IGenericRepository, GenericRepository };
