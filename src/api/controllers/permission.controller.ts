/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { PermissionService } from '@services';
import { PermissionRequestDTO } from '@dtos/request';

@injectable()
export class PermissionController {
  public router: Router;

  constructor(@inject(PermissionService) private permissionService: PermissionService) {
    this.router = Router();
    this.routes();
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.permissionService.getAll();
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.permissionService.create(req.body);
    res.json(result);
  };

  public getByID = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.permissionService.getById(id);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateDto = req.body;
    const result = await this.permissionService.update(id, updateDto);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.permissionService.delete(id);
    res.json(result);
  };
  public search = async (req: Request, res: Response): Promise<void> => {
    const result = await this.permissionService.search(req.body);
    res.json(result);
  };

  private routes() {
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getByID);
    this.router.post('/', validationMiddleware(PermissionRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(PermissionRequestDTO), this.update);
    this.router.delete('/:id', this.delete);
  }
}
