import { validationMiddleware } from '@api/middlewares';
import { RequestDemoDTO, SearchCriteriaRequestDTO } from '@dtos/request';
import { RequestDemoService } from '@services';
import { Request, Response, Router } from 'express';
import { inject, injectable } from 'tsyringe';

@injectable()
export class RequestDemoController {
  public router: Router;
  private requestDemoService: RequestDemoService;
  constructor(@inject(RequestDemoService) requestDemoService: RequestDemoService) {
    this.requestDemoService = requestDemoService;
    this.router = Router();
    this.routes();
  }

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.requestDemoService.create(req.body);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const dataTuUpdate: RequestDemoDTO = req.body;
    const result = await this.requestDemoService.update(req.params.id, dataTuUpdate);
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const result = await this.requestDemoService.getById(req.params.id);
    res.json(result);
  };

  public search = async (req: Request, res: Response): Promise<void> => {
    const result = await this.requestDemoService.search(req.body);
    res.json(result);
  };

  public routes() {
    this.router.get('/:id', this.getById);
    this.router.post('/', validationMiddleware(RequestDemoDTO), this.create);
    this.router.put('/:id', validationMiddleware(RequestDemoDTO), this.update);
    this.router.post('/search', validationMiddleware(SearchCriteriaRequestDTO), this.search);
  }
}
export default RequestDemoController;
