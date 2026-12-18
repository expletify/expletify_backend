/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { UserSubscriptionPaymentRequestDTO } from '@dtos/request';
import { UserSubscriptionPaymentResponseDTO } from '@dtos/response';
import { UserSubscriptionPaymentService } from '@services';

@injectable()
export class UserSubscriptionPaymentController {
  public router: Router;

  constructor(
    @inject(UserSubscriptionPaymentService) private userSubscriptionPaymentService: UserSubscriptionPaymentService
  ) {
    this.router = Router();
    this.routes();
  }

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionPaymentService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.userSubscriptionPaymentService.update(params.id, body);
    res.json(result);
  };

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionPaymentService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userSubscriptionPaymentService.getById(req.params.id);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.userSubscriptionPaymentService.softDelete(id);
    res.json(result);
  };

  private routes() {
    this.router.post('/', validationMiddleware(UserSubscriptionPaymentRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(UserSubscriptionPaymentResponseDTO), this.update);
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.delete('/:id', this.delete);
  }
}
