import { inject, injectable } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { LocationService } from '@services/location.service';

@injectable()
export class LocationController {
  public router: Router;

  constructor(@inject(LocationService) private locationService: LocationService) {
    this.router = Router();
    this.routes();
  }

  public getStates = async (req: Request, res: Response): Promise<void> => {
    const states = await this.locationService.getStates();
    res.json(states);
  };

  public getCities = async (req: Request, res: Response): Promise<void> => {
    const { stateId, stateName } = req.query;
    const cities = await this.locationService.getCities(
      stateId as string | undefined,
      stateName as string | undefined,
    );
    res.json(cities);
  };

  private routes() {
    this.router.get('/states', this.getStates);
    this.router.get('/cities', this.getCities);
  }
}
