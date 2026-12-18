import { inject, injectable } from 'tsyringe';
import { Request, Response, Router } from 'express';
import { AccountService } from '@services/account.service';
import { UserContext } from '@utils/context';

@injectable()
export class UsageController {
  public router: Router;
  private _accountService: AccountService;

  constructor(
    @inject(AccountService) accountService: AccountService,
  ) {
    this.router = Router();
    this._accountService = accountService;
    this.routes();
  }

  public getSummary = async (req: Request, res: Response): Promise<void | Response> => {
    try {
      const userId = UserContext.userId || (req.user as any)?.id;
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const { startDate, endDate } = req.query;
      const result = await this._accountService.getUsageSummary(
        userId,
        startDate as string | undefined,
        endDate as string | undefined
      );
      return res.json(result);
    } catch (error) {
      console.error('Error fetching usage summary:', error);
      return res.status(500).json({ message: 'Failed to fetch usage summary' });
    }
  };

  private routes() {
    this.router.get('/summary', this.getSummary);
    this.router.get('/custom', this.getSummary);
  }
}
