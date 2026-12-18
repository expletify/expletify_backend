import { inject, injectable } from 'tsyringe';
import { NextFunction, Request, Response, Router } from 'express';
import { validationMiddleware } from '@api/middlewares';
import passport from 'passport';
import { CredentialDTO, VerificationCodeDTO, UserRequestDTO, VerifyEmailDTO, VerifyTokenRequestDTO } from '@dtos/request';
import { UserResponseDTO } from '@dtos/response';
import { TokenService } from '@services';
import { ForgotPasswordDTO } from '@dtos/request/account/forget-password.dto';
import { ResetPasswordDTO } from '@dtos/request/account/reset-password.dto';
import { ChangePasswordDTO } from '@dtos/request/account/change-password.dto';
import { AccountService } from '@services/account.service';

@injectable()
export class AccountController {
  public router: Router;
  private _accountService: AccountService;
  private _tokenService: TokenService;

  constructor(
    @inject(AccountService) accountService: AccountService,
    @inject(TokenService) tokenService: TokenService,
  ) {
    this.router = Router();
    this.routes();
    this._accountService = accountService;
    this._tokenService = tokenService;
  }

  public signUp = async (req: Request, res: Response): Promise<void | Response> => {
    const user: UserRequestDTO = req.body;
    const result = await this._accountService.registerUser(user);
    res.json(result);
  };

  public signIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    passport.authenticate('local', (err: unknown, user: UserResponseDTO) => {
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: 'Authentication failed' });

      const payload = { id: user.id, email: user.email, name: `${user.firstName} ${user.lastName}`, role: user.role, company: user.company };
      const token = this._tokenService.generateToken(payload);
      return res.json({ token: token, expiresIn: '1h' });
    })(req, res, next);
  };

  public forgotPassword = async (req: Request, res: Response): Promise<void | Response> => {
    const { email } = req.body;
    const result = await this._accountService.forgotPassword({ email });
    res.json(result);
  };

  public resetPassword = async (req: Request, res: Response): Promise<void | Response> => {
    const { newPassword, resetPasswordToken } = req.body;
    const result = await this._accountService.resetPasswordWithToken(resetPasswordToken, newPassword);
    res.json(result);
  };

  public changePassword = async (req: Request, res: Response): Promise<void | Response> => {
    const { oldPassword: currentPassword, newPassword: password } = req.body;
    const result = await this._accountService.changePassword(currentPassword, password);
    return res.json(result);
  };

  public verifyEmail = async (req: Request, res: Response): Promise<void | Response> => {
    const { email, verificationCode } = req.body as VerifyEmailDTO;
    const result = await this._accountService.verifyEmail({ email, verificationCode });

    if (result instanceof Error) {
      return res.json(result);
    }

    const payload = { id: result.id, email: result.email, name: `${result.lastName}, ${result.firstName}`, role: result.role };
    const token = this._tokenService.generateToken(payload);
    return res.json({ token: token, expiresIn: '1h' });
    //return res.json(result);
  };

  public verificationCode = async (req: Request, res: Response): Promise<void | Response> => {
    const { email } = req.body as VerificationCodeDTO;
    const result = await this._accountService.resendVerificationCode({ email });
    return res.json(result);
  };

  public verifyToken = async (req: Request, res: Response): Promise<void | Response> => {
    const request = req.body as VerifyTokenRequestDTO;
    const result = await this._accountService.verifyToken(request);
    return res.json(result);
  };

  private routes() {
    this.router.post('/sign-up', [validationMiddleware(UserRequestDTO)], this.signUp);
    this.router.post('/sign-in', [validationMiddleware(CredentialDTO), passport.authenticate('local')], this.signIn);
    this.router.post('/forgot-password', validationMiddleware(ForgotPasswordDTO), this.forgotPassword);
    this.router.post('/reset-password', validationMiddleware(ResetPasswordDTO), this.resetPassword);
    this.router.post('/change-password', validationMiddleware(ChangePasswordDTO), this.changePassword);
    this.router.post('/verify-email', validationMiddleware(VerifyEmailDTO), this.verifyEmail);
    this.router.post('/verification-code', validationMiddleware(VerificationCodeDTO), this.verificationCode);
    this.router.post('/verify-token', validationMiddleware(VerifyTokenRequestDTO), this.verifyToken);
  }
}
