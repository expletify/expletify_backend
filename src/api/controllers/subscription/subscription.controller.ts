/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { SubscriptionRequestDTO } from '@dtos/request/subscription/subscription-request.dto';
import { SubscriptionService } from '@services/subscription/subscription.service';

@injectable()
export class SubscriptionController {
  public router: Router;

  constructor(
    @inject(SubscriptionService) private subscriptionService: SubscriptionService
  ) {
    this.router = Router();
    this.routes();
  }

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.subscriptionService.update(params.id, body);
    res.json(result);
  };

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.subscriptionService.getById(req.params.id);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.subscriptionService.softDelete(id);
    res.json(result);
  };

  private routes() {
    this.router.post('/', validationMiddleware(SubscriptionRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(SubscriptionRequestDTO), this.update);
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.delete('/:id', this.delete);
  }
}
