/* eslint-disable no-unused-vars */
import { Model, ModelCtor } from 'sequelize-typescript';
import { FindOptions, Transaction } from 'sequelize';
import { GenericRepository } from '@data/repository';
import { BadDataError, NotFoundError } from '@utils/errors';
import { FetchLimit } from '@utils/const';
import { buildFindOptionsFromCriteria } from '@utils';
import { SearchCriteriaRequestDTO } from '@dtos/request';
import { PaginationResponse } from '@dtos/response';

export interface IGenericService<REDTO, RSDTO> {
  getAll(reqAssoc: string[], limit: number): Promise<RSDTO[] | Error>;
  getById(id: string, reqAssoc: string[]): Promise<RSDTO | Error>;
  create(item: REDTO, addWithAssoc?: string[]): Promise<RSDTO | Error>;
  update(id: string, updateDto: REDTO): Promise<RSDTO | Error>;
  delete(id: string, reqAssoc: string[]): Promise<boolean | Error>;
  find(findOptions: FindOptions, reqAssoc: string[]): Promise<RSDTO[] | Error>;
  findOne(findOptions: FindOptions, reqAssoc: string[]): Promise<RSDTO | Error>;
  search(searchCriteria: SearchCriteriaRequestDTO, reqAssoc?: string[]): Promise<RSDTO[] | Error>;
}

export abstract class GenericService<T extends Model, REDTO, RSDTO> implements IGenericService<REDTO, RSDTO> {
  protected repository: GenericRepository<T>;
  constructor(
    protected model: ModelCtor<T>,
    protected dtoToEntityMapper: (dto: REDTO) => T,
    private entityToDtoMapper: (entity: T) => RSDTO,
    protected entitiesToDtosMapper: (entity: T[]) => RSDTO[],
    private duplicateEntryCriteria?: (model: Partial<T>) => FindOptions,
  ) {
    this.repository = new GenericRepository<T>(model);
  }

  get taregtModel() {
    return this.model;
  }

  protected validateIdForOperation(id: string) {
    if (!id || id === '') {
      return new BadDataError('Invalid id for operation');
    }
  }

  async transaction<T>(fn: (t: Transaction) => Promise<T>): Promise<T> {
    return this.repository.transaction(fn);
  }

  async create(createDto: REDTO, addWithAssoc?: string[]): Promise<RSDTO | Error> {
    const newModel: T = this.dtoToEntityMapper(createDto).dataValues;

    const result = await this.repository.create(newModel, this.duplicateEntryCriteria, addWithAssoc);

    if (result.isFailure) {
      return result.error!;
    }

    return this.entityToDtoMapper(result.value!);
  }

  async createBulk(requestDtos: REDTO[]): Promise<{ createdRecords: number; existingRecords: T[] } | Error> {
    const models = requestDtos.map((dto) => this.dtoToEntityMapper(dto).dataValues);
    const result = await this.repository.createBulk(models, this.duplicateEntryCriteria);
    if (result.isFailure) {
      return result.error!;
    }
    return {
      createdRecords: result.value!.createdModels.length,
      existingRecords: result.value!.existingModels,
    };
  }

  async update(id: string, updateDto: REDTO): Promise<RSDTO | Error> {
    this.validateIdForOperation(id);
    const model: T = this.dtoToEntityMapper(updateDto).dataValues;
    model.id = id;
    const result = await this.repository.update(id, model);
    if (result.isFailure) {
      return result.error!;
    }
    return this.entityToDtoMapper(result.value!);
  }

  async updateBulk(updates: { id: string; updateDto: REDTO }[]): Promise<number | Error> {
    updates.forEach(({ id }) => {
      this.validateIdForOperation(id);
    });

    // Map DTOs to entity models
    const models = updates.map(({ id, updateDto }) => {
      const model: T = this.dtoToEntityMapper(updateDto).dataValues;
      model.id = id;
      return { id, updateModel: model };
    });

    // Call the repository's updateBulk method
    const result = await this.repository.updateBulk(models);

    if (result.isFailure) {
      return result.error!;
    }

    return result.value!;
  }

  async delete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const result = await this.repository.delete(id);
    if (result.isFailure) {
      return result.error!;
    }
    return result.value!;
  }

  async softDelete(id: string): Promise<boolean | Error> {
    this.validateIdForOperation(id);
    const updateDto = { isDelete: true } as unknown as Partial<T>; // Use isDelete field for soft delete
    const result = await this.repository.update(id, updateDto as T);
    if (result.isFailure) {
      return result.error!;
    }
    return true;
  }

  async getAll(reqAssoc?: string[], limit: number = FetchLimit): Promise<RSDTO[] | Error> {
    const result = await this.repository.getAll(reqAssoc, limit);
    if (result.isFailure) {
      return result.error!;
    }
    return this.entitiesToDtosMapper(result.value!);
  }

  async getById(id: string, reqAssoc?: string[]): Promise<RSDTO | Error> {
    this.validateIdForOperation(id);

    const result = await this.repository.getById(id, reqAssoc);
    if (result.isFailure) {
      return result.error!;
    }

    return this.entityToDtoMapper(result.value!);
  }

  async find(findOptions: FindOptions, reqAssoc?: string[]): Promise<RSDTO[] | Error> {
    const result = await this.repository.find(findOptions, reqAssoc);
    if (result.isFailure) {
      return result.error!;
    }
    return this.entitiesToDtosMapper(result.value!);
  }

  async findOne(findOptions: FindOptions, reqAssoc?: string[]): Promise<RSDTO | Error> {
    const result = await this.repository.findOne(findOptions, reqAssoc);
    if (result.isFailure) {
      return result.error!;
    }
    return this.entityToDtoMapper(result.value!);
  }

  async search(searchCriteria: SearchCriteriaRequestDTO, reqAssoc?: string[]): Promise<RSDTO[] | Error> {
    const result = await this.repository.find(buildFindOptionsFromCriteria(this.model, searchCriteria), reqAssoc);
    if (result.isFailure) {
      return result.error!;
    }
    return this.entitiesToDtosMapper(result.value!);
  }

  async getAllWithPagination(
    reqAssoc: string[],
    limit: number = FetchLimit,
    page: number,
  ): Promise<PaginationResponse<RSDTO> | Error> {
    const offset = (page - 1) * limit;

    const result = await this.repository.getAllWithPagination(reqAssoc, limit, offset);

    if (!result.value) {
      return result.error!;
    }

    const items = this.entitiesToDtosMapper(result.value.items);
    const totalItems = result.value.totalItems;
    const totalPages = Math.ceil(totalItems / limit);

    const paginationResponse = new PaginationResponse<RSDTO>(
      page, // currentPage
      limit, // pageSize
      totalItems, // totalItems
      totalPages, // totalPages
      items, // data
    );

    return paginationResponse;
  }

  async searchWithPagination(
    searchCriteria: SearchCriteriaRequestDTO,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    reqAssoc: string[] = [],
    limit: number = FetchLimit,
  ): Promise<PaginationResponse<RSDTO> | Error> {
    const offset = searchCriteria.offset || 0;
    limit = searchCriteria.limit || limit;

    if (!Array.isArray(searchCriteria.criteria) || searchCriteria.criteria.length === 0) {
      return new BadDataError('Search criteria must be a non-empty array.');
    }

    const findOptions = buildFindOptionsFromCriteria(this.model, searchCriteria);

    const result = await this.model.findAndCountAll(findOptions);

    if (!result.rows || result.rows.length === 0) {
      return new NotFoundError('Search criteria must be a non-empty array.');
    }

    const page = Math.floor(offset / limit) + 1;
    const items = this.entitiesToDtosMapper(result.rows as unknown as T[]);
    const totalItems = result.count;
    const totalPages = Math.ceil(totalItems / limit);

    const paginationResponse = new PaginationResponse<RSDTO>(
      page, // currentPage
      limit, // pageSize
      totalItems, // totalItems
      totalPages, // totalPages
      items, // data
    );

    return paginationResponse;
  }
}
