/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { UserSubscriptionService } from '@services/subscription/user-subscription.service';
import { UserSubscriptionLimitRequestDTO, UserSubscriptionRequestDTO } from '@dtos/request';
import { UserSubscriptionLimitService } from '@services';

@injectable()
export class UserSubscriptionController {
  public router: Router;

  constructor(
    @inject(UserSubscriptionService) private userSubscriptionService: UserSubscriptionService,
    @inject(UserSubscriptionLimitService) private userSubscriptionLimitService: UserSubscriptionLimitService

  ) {
    this.router = Router();
    this.routes();
  }

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.userSubscriptionService.update(params.id, body);
    res.json(result);
  };

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionService.getById(req.params.id);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.userSubscriptionService.softDelete(id);
    res.json(result);
  };

  // UserSubscriptionLimit

  public createLimit = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionLimitService.create(req.body);
    res.json(result);
  };

  public updateLimit = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.userSubscriptionLimitService.update(params.id, body);
    res.json(result);
  };

  public getAllLimit = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionLimitService.getAll();
    res.json(result);
  };

  public getLimitById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionLimitService.getById(req.params.id);
    res.json(result);
  };

  public deleteLimit = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.userSubscriptionLimitService.softDelete(id);
    res.json(result);
  };


  // UserSubscription Endpoints
  private routes() {
    this.router.post('/', validationMiddleware(UserSubscriptionRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(UserSubscriptionRequestDTO), this.update);
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.delete('/:id', this.delete);

  // UserSubscriptionLimit Endpoints
    this.router.post('/limits', validationMiddleware(UserSubscriptionLimitRequestDTO), this.createLimit);
    this.router.put('/limits/:id', validationMiddleware(UserSubscriptionLimitRequestDTO), this.updateLimit);
    this.router.get('/limits/get', this.getAllLimit);
    this.router.get('/limits/:id', this.getLimitById);
    this.router.delete('/limits/:id', this.deleteLimit);
  }

}
