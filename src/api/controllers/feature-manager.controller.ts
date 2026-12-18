/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { FeatureManagerService } from '@services';
import { FeatureManagerRequestDTO } from '@dtos/request';

@injectable()
export class FeatureManagerController {
  public router: Router;

  constructor(@inject(FeatureManagerService) private featureManagerService: FeatureManagerService) {
    this.router = Router();
    this.routes();
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.featureManagerService.getAll();
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.featureManagerService.create(req.body);
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.featureManagerService.getById(id);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateDto = req.body;
    const result = await this.featureManagerService.update(id, updateDto);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.featureManagerService.delete(id);
    res.json(result);
  };

  private routes() {
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.post('/', validationMiddleware(FeatureManagerRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(FeatureManagerRequestDTO), this.update);
    this.router.delete('/:id', this.delete);
  }
}
