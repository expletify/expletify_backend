/* eslint-disable no-unused-vars */
import { injectable, inject } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import { TicketService, TicketLogService } from '@services';
import { TicketRequestDTO, TicketLogRequestDTO } from '@dtos/request';

@injectable()
export class TicketController {
  public router: Router;

  constructor(
    @inject(TicketService) private ticketService: TicketService,
    @inject(TicketLogService) private ticketLogService: TicketLogService,
  ) {
    this.router = Router();
    this.routes();
  }

  // Ticket Methods

  public getAll = async (req: Request, res: Response): Promise<void> => {
    const result = await this.ticketService.getAll();
    res.json(result);
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const result = await this.ticketService.create(req.body);
    res.json(result);
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.ticketService.getById(id);
    res.json(result);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateDto = req.body;
    const result = await this.ticketService.update(id, updateDto);
    res.json(result);
  };

  public delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.ticketService.delete(id);
    res.json(result);
  };

  public findTicketByUserId = async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId;
    const results = await this.ticketService.find({ where: { userId } });
    res.json(results);
  };

  // Ticket Log Methods

  public createLog = async (req: Request, res: Response): Promise<void> => {
    const result = await this.ticketLogService.create(req.body);
    res.status(201).json(result);
  };

  public getLogById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.ticketLogService.getById(id);
    res.json(result);
  };

  public updateLog = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateDto = req.body;
    const result = await this.ticketLogService.update(id, updateDto);
    res.json(result);
  };

  public deleteLog = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.ticketLogService.delete(id);
    res.json(result);
  };

  public getLogByTicketId = async (req: Request, res: Response): Promise<void> => {
    const { ticketId } = req.params;
    const result = await this.ticketLogService.find({ where: { ticketId } });
    res.json(result);
  };

  private routes() {
    // Ticket routes
    this.router.get('/get', this.getAll);
    this.router.get('/:id', this.getById);
    this.router.post('/', validationMiddleware(TicketRequestDTO), this.create);
    this.router.put('/:id', validationMiddleware(TicketRequestDTO), this.update);
    this.router.delete('/:id', this.delete);
    this.router.get('/user/:userId', this.findTicketByUserId); // <-- New Route

    // Get Log By Ticket Id
    this.router.get('/:ticketId/logs', this.getLogByTicketId);

    // Ticket Log routes
    this.router.post('/log/', validationMiddleware(TicketLogRequestDTO), this.createLog);
    this.router.get('/log/:id', this.getLogById);
    this.router.put('/log/:id', validationMiddleware(TicketLogRequestDTO), this.updateLog);
    this.router.delete('/log/:id', this.deleteLog);
  }
}
