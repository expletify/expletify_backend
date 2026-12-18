/* eslint-disable no-unused-vars */
import { Request, Response, Router } from 'express';
import { DefaultEmailAssignmentService } from '@services';
import { validationMiddleware } from '@api/middlewares';
import { passportConfigured } from '@config';
import { inject, injectable } from 'tsyringe';
import DefaultEmailAssignmentRequestDto from '@dtos/request/default-email-assignment-request.dto';

@injectable()
export class DefaultEmailAssignmentController {
  public router: Router;

  constructor(@inject(DefaultEmailAssignmentService) private defaultEmailAssignmentService: DefaultEmailAssignmentService) {
    this.router = Router();
    this.routes();
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.defaultEmailAssignmentService.getAll();
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.defaultEmailAssignmentService.getById(req.params.id);
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.defaultEmailAssignmentService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { params, body } = req;
    const result = await this.defaultEmailAssignmentService.update(params.id, body);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const result = await this.defaultEmailAssignmentService.delete(req.params.id);
    res.json(result);
  };

  private routes() {
    this.router.get('/', this.getAll);
    this.router.get('/:id', passportConfigured.authenticate('jwt', { session: false }), this.getById);
    this.router.post('/', validationMiddleware(DefaultEmailAssignmentRequestDto), this.create);
    this.router.put('/:id', this.update);
    this.router.delete('/:id', passportConfigured.authenticate('jwt', { session: false }), this.delete);
  }
}
