/* eslint-disable no-unused-vars */
import { Request, Response, Router } from 'express';
import { UserService } from '@services';
import { validationMiddleware } from '@api/middlewares';
import { passportConfigured } from '@config';
import { UserRequestDTO } from '@dtos/request';
import { inject, injectable } from 'tsyringe';

@injectable()
export class UserController {
  public router: Router;

  constructor(@inject(UserService) private userService: UserService) {
    this.router = Router();
    this.routes();
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userService.getById(req.params.id);
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userService.registerUser(req.body);
    res.json(result);
  };

  public createBulk = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userService.registerBulkUser(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.userService.update(params.id, body);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const result = await this.userService.delete(req.params.id);
    res.json(result);
  };

  private routes() {
    this.router.get('/', this.getAll);
    this.router.get('/:id', passportConfigured.authenticate('jwt', { session: false }), this.getById);
    this.router.post('/', validationMiddleware(UserRequestDTO), this.create);
    this.router.post('/createBulk', validationMiddleware(UserRequestDTO), this.createBulk);
    this.router.put('/:id', this.update);
    this.router.delete('/:id', passportConfigured.authenticate('jwt', { session: false }), this.delete);
  }
}
