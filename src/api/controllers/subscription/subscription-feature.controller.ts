/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { SubscriptionFeatureService } from '@services/subscription/subscription-feature.service';
import { SubscriptionFeatureRequestDTO } from '@dtos/request';

@injectable()
export class SubscriptionFeatureController {
  public router: Router;

  constructor(
    @inject(SubscriptionFeatureService) private subscriptionFeatureService: SubscriptionFeatureService
  ) {
    this.router = Router();
    this.routes();
  }

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionFeatureService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.subscriptionFeatureService.update(params.id, body);
    res.json(result);
  };

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionFeatureService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionFeatureService.getById(req.params.id);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.subscriptionFeatureService.softDelete(id);
    res.json(result);
  };

  private routes() {
    this.router.post('/', validationMiddleware(SubscriptionFeatureRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(SubscriptionFeatureRequestDTO), this.update);
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.delete('/:id', this.delete);
  }
}
