/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { RoleService } from '@services';
import { RoleRequestDTO } from '@dtos/request';

@injectable()
export class RoleController {
  public router: Router;

  constructor(@inject(RoleService) private roleService: RoleService) {
    this.router = Router();
    this.routes();
  }

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.roleService.getAll();
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.roleService.create(req.body);
    res.json(result);
  };

  public getByID = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.roleService.getById(id);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateDto = req.body;
    const result = await this.roleService.update(id, updateDto);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.roleService.delete(id);
    res.json(result);
  };

  public getDefaultRoles = async (req: Request, res: Response): Promise<void> => {
    const result = await this.roleService.getDefaultRoles();
    res.json(result);
  };

  private routes() {
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getByID);
    this.router.post('/', validationMiddleware(RoleRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(RoleRequestDTO), this.update);
    this.router.delete('/:id', this.delete);
    this.router.get('/default/role', this.getDefaultRoles);
  }
}
