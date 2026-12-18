import User from '@data/models/user.model';
import { GenericRepository } from '@data/repository';
import { inject, injectable } from 'tsyringe';
import bcrypt from 'bcryptjs';
import { UserResponseDTO, VerifyTokenResponseDTO } from '@dtos/response';
import { mapper } from '@config';
import { BadDataError, generateCode, NotFoundError, UnknownError } from '@utils';
import { CredentialDTO, ForgotPasswordDTO, UserRequestDTO, VerifyEmailDTO, VerificationCodeDTO, VerifyTokenRequestDTO } from '@dtos/request';
import { EmailService, TokenService, UserService, CacheService, RoleService } from '@services';
import { EMAIL } from '@utils/const';
import { ApiSuccess } from '@types';
import { UserContext } from '@utils/context';
import { ErrorMessages } from '@utils/const/error-message.constants';
import { nameof } from 'ts-simple-nameof';
import UserSubscription from '@data/models/subscription/user-subscription.model';
import UserSubscriptionPayment from '@data/models/subscription/user-subscription-payment.model';
import Subscriptions from '@data/models/subscription/subscription.model';
import SubscriptionFeature from '@data/models/subscription/subscription-feature.model';
import { UserDocumentScan } from '@data/models/user-document-scan.model';
import { UserSubscriptionPaymentRequestDTO } from '@dtos/request';
import { PaymentStatus } from '@utils/enum/payment-status.enum';
import { UserSubscriptionPaymentService } from '@services/subscription/user-subscription-payment.service';
import { UserSubscriptionService } from '@services/subscription/user-subscription.service';
import { Op, fn, col, literal } from 'sequelize';
import { PaymentServiceResponseDTO } from '@dtos/response/payment/payment-response.dto';

@injectable()
export class AccountService {
  private userRepository: GenericRepository<User>;
  private _userService: UserService;
  private _emailService: EmailService;
  private _cacheService: CacheService;
  private _tokenService: TokenService;
  private _roleService: RoleService;
  private _userSubscriptionPaymentService: UserSubscriptionPaymentService;

  constructor(
    @inject(UserService) userService: UserService,
    @inject(EmailService) emailService: EmailService,
    @inject(CacheService) cacheService: CacheService,
    @inject(TokenService) tokenService: TokenService,
    @inject(RoleService) roleService: RoleService,
    @inject(UserSubscriptionPaymentService) userSubscriptionPaymentService: UserSubscriptionPaymentService,
  ) {
    this.userRepository = new GenericRepository<User>(User);
    this._userService = userService;
    this._emailService = emailService;
    this._cacheService = cacheService;
    this._tokenService = tokenService;
    this._roleService = roleService;
    this._userSubscriptionPaymentService = userSubscriptionPaymentService;
  }

  async registerUser(user: UserRequestDTO): Promise<ApiSuccess | Error> {
    try {
      const result = await this._userService.registerUser(user);
      if (result instanceof Error) {
        return result;
      }

      // Create a free subscription for the new user
      try {
        const createdUser = await this.userRepository.findOne({ where: { email: user.email } });
        if (createdUser.isSuccess && createdUser.value) {
          const freeSubscription = await Subscriptions.findOne({
            where: { name: 'Free', isDelete: false, isActive: true },
          });
          if (freeSubscription) {
            const userSubscription = await UserSubscription.create({
              userId: createdUser.value.id,
              subscriptionId: freeSubscription.id,
              createdById: createdUser.value.id,
              updatedById: createdUser.value.id,
            } as any);

            const userSubscriptionPayment: UserSubscriptionPaymentRequestDTO = {

              userSubscriptionId: userSubscription.id,
              userId: createdUser.value.id,
              amount: 0,
              transactionId: '00000',
              status: PaymentStatus.COMPLETED,
              paymentDate: new Date(),
              createdById: createdUser.value.id,
              updatedById: createdUser.value.id,
            };
            const subscriptionPayment = await this._userSubscriptionPaymentService.create(userSubscriptionPayment);
            if (subscriptionPayment instanceof Error) {
              return subscriptionPayment;
            }

            const paymentServiceResponse: PaymentServiceResponseDTO = {
              userId: subscriptionPayment.userId,
              userSubscriptionId: userSubscription.id,
              status: PaymentStatus.COMPLETED,
              isFree: true,
            };
            console.log(`Free subscription created for user: ${createdUser.value.id}`);

          } else {
            console.warn('No active Free subscription plan found in database. Skipping auto-subscription.');
          }
        }
      } catch (subError) {
        // Don't fail registration if subscription creation fails
        console.error('Error creating free subscription for new user:', subError);
      }

      return ApiSuccess.instance('Success: User registration successful.');
    } catch (error) {
      console.error('Error during account registration:', error);
      return new UnknownError();
    }
  }

  async authenticateUser(credentials: CredentialDTO): Promise<UserResponseDTO | Error> {
    try {
      const searchResult = await this.userRepository.findOne(
        {
          where: { email: credentials.email },
        },
        [nameof<User>((x) => x.userRole)],
      );
      // console.log(searchResult);
      if (searchResult.isFailure) {
        if (searchResult.error! instanceof NotFoundError) {
          return new BadDataError('Invalid Email/Password');
        }
        return searchResult.error!;
      }
      const userFromSearch = searchResult.value!;

      if (!userFromSearch.isEmailVerified) {
        return new BadDataError('Your email address has not been verified. Please check your inbox for the verification email.');
      }

      const isMatch = await bcrypt.compare(credentials.password, userFromSearch.password!);
      if (!isMatch) {
        return new BadDataError('Invalid Email/Password');
      }

      return mapper.map(userFromSearch, User, UserResponseDTO);
      // eslint-disable-next-line no-unused-vars
    } catch (_) {
      return new UnknownError();
    }
  }

  async forgotPassword({ email }: ForgotPasswordDTO): Promise<ApiSuccess | Error> {
    const searchResult = await this.userRepository.findOne({ where: { email } });

    if (searchResult.isFailure) {
      return searchResult.error!;
    }

    const user = searchResult.value!;
    const resetToken = this._tokenService.generateToken({ id: user.id, email: user.email });

    const FRONTEND_APP_URL = process.env.FRONTEND_APP_URL;

    const resetLink = `${FRONTEND_APP_URL}/reset-password?verifier=${resetToken}`;

    const templateData = { resetLink };

    this._emailService.sendEmail({
      to: user.email,
      subject: EMAIL.SUBJECTS.RESET_PASSWORD_REQUEST,
      templateName: EMAIL.TEMPLATES.Forgot_PASSWORD_REQUEST,
      templateData,
    });

    return ApiSuccess.instance('Success: password reset link has been successfully sent to your email address');
  }

  async resetPasswordWithToken(resetPasswordToken: string, newPassword: string): Promise<ApiSuccess | Error> {
    const decoded = this._tokenService.decodeToken(resetPasswordToken);
    const { id } = decoded;

    const searchResult = await this.userRepository.findOne({ where: { id } });

    if (searchResult.isFailure) {
      return searchResult.error!;
    }

    const user = searchResult.value!;
    user.password = newPassword;
    await user.save();

    const templateData = { user };

    this._emailService.sendEmail({
      to: user.email,
      subject: EMAIL.SUBJECTS.CHANGE_PASSWORD_SUCCESS,
      templateName: EMAIL.TEMPLATES.RESET_PASSWORD_REQUEST,
      templateData,
    });

    return ApiSuccess.instance('Success: password updated.');
  }

  async changePassword(currentPassword: string, password: string): Promise<ApiSuccess | Error> {
    const searchResult = await this.userRepository.getById(UserContext.userId!);

    if (searchResult.isFailure) {
      return searchResult.error!;
    }

    const user = searchResult.value!;

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return new BadDataError('Current password does not match.');
    }
    user.password = password;
    await user.save();

    const templateData = { user };

    this._emailService.sendEmail({
      to: user.email,
      subject: EMAIL.SUBJECTS.CHANGE_PASSWORD_SUCCESS,
      templateName: EMAIL.TEMPLATES.CHANGE_PASSWORD_SUCCESS,
      templateData,
    });

    return ApiSuccess.instance('Success: password updated.');
  }

  async verifyEmail({ email, verificationCode }: VerifyEmailDTO): Promise<UserResponseDTO | Error> {

    const searchResult = await this.userRepository.findOne({ where: { email } });

    if (searchResult.isFailure) {
      return searchResult.error!;
    }

    // Retrieve the cached email using the verification code
    const cacheKey = `emailVerificationCode:${email}`;

    const emailVerificationCode = this._cacheService.get<string>(cacheKey);

    if (!emailVerificationCode || Number(emailVerificationCode) !== Number(verificationCode)) {
      return new BadDataError(ErrorMessages.InvalidCode);
    }

    const user = searchResult.value!;

    await this.userRepository.update(user.id, { isEmailVerified: true });

    return mapper.map(user, User, UserResponseDTO);
    //return ApiSuccess.instance('Your email has been successfully verified');
  }

  async resendVerificationCode({ email }: VerificationCodeDTO): Promise<ApiSuccess | Error> {
    const searchResult = await this.userRepository.findOne({ where: { email } });

    if (searchResult.isFailure) {
      return searchResult.error!;
    }

    // Retrieve the cached email using the verification code
    const emailVerificationCode = generateCode();
    const cacheKey = `emailVerificationCode:${email}`;
    this._cacheService.set(cacheKey, emailVerificationCode, 300); // for 5 minutes

    this._emailService.sendEmail<{ emailVerificationCode: number }>({
      to: email,
      subject: EMAIL.SUBJECTS.VERIFICATION_CODE_REQUEST,
      templateName: EMAIL.TEMPLATES.VERIFICATION_CODE_REQUEST,
      templateData: { emailVerificationCode: emailVerificationCode },
    });

    return ApiSuccess.instance('Verification code has been sent to your email address.');
  }

  async verifyToken(request: VerifyTokenRequestDTO): Promise<VerifyTokenResponseDTO> {
    try {
      const decoded: any = this._tokenService.decodeToken(request.token);
      const userId = decoded.id;

      let firstName: string | undefined;
      // 1. Get User First Name
      const userResult = await this.userRepository.getById(userId);
      if (userResult.isSuccess) {
        firstName = userResult.value!.firstName;
      }

      // 2. Get Latest Subscription & Limits
      const userSubscription = await UserSubscription.findOne({
        where: {
          userId,
          isDelete: false,
          startDate: { [Op.lte]: new Date() },
          // endDate check removed as per previous task
        },
        order: [['createdAt', 'DESC']],
        include: [
          {
            model: UserSubscriptionPayment,
            as: 'userSubscriptionPayment',
            required: true,
            where: {
              status: 'Completed',
            },
            order: [['createdAt', 'DESC']],
          },
          {
            model: Subscriptions,
            as: 'subscription',
            required: true,
            include: [
              {
                model: SubscriptionFeature,
                as: 'subscriptionFeature',
                required: false,
              }
            ]
          }
        ]
      });

      let plan = 'Free';
      let subscriptionLimit = 0;
      let documentScanUsage = 0;

      if (userSubscription && userSubscription.subscription) {
        plan = userSubscription.subscription.name;

        const features = userSubscription.subscription.subscriptionFeature || [];
        const feature = features.find(f => f.featureKey === 'MAX_DOCUMENT_SCANS');
        subscriptionLimit = feature ? Number(feature.featureValue) : 1000;

        // 3. Get Usage
        documentScanUsage = await UserDocumentScan.count({
          where: {
            userId,
            status: 'SUCCESS',
            createdAt: {
              [Op.gte]: userSubscription.startDate
            }
          }
        });
      }

      return {
        isValid: true,
        user: decoded,
        firstName,
        plan,
        subscriptionLimit,
        documentScanUsage
      };
    } catch (error: any) {
      const isExpired = error.message?.includes('expired') || error.name === 'TokenExpiredError';
      return {
        isValid: false,
        error: isExpired ? 'TokenExpired' : 'TokenInvalid',
      };
    }
  }

  /**
   * Get dashboard summary data for the authenticated user.
   */
  async getDashboardSummary(userId: string): Promise<any> {
    // 1. Get Active Subscription with nested features
    const userSubscription = await UserSubscription.findOne({
      where: {
        userId,
        isDelete: false,
        startDate: { [Op.lte]: new Date() },
      },
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: UserSubscriptionPayment,
          as: 'userSubscriptionPayment',
          required: true,
          where: {
            status: 'Completed',
          },
          order: [['createdAt', 'DESC']],
        },
        {
          model: Subscriptions,
          as: 'subscription',
          required: true,
          include: [
            {
              model: SubscriptionFeature,
              as: 'subscriptionFeature',
              required: false,
            },
          ],
        },
      ],
    });

    let plan = 'Free';
    let subscriptionLimit = 0;
    let documentScanUsage = 0;
    let remaining = 0;
    let renewalDate: Date | null = null;

    if (userSubscription && userSubscription.subscription) {
      plan = userSubscription.subscription.name;
      renewalDate = userSubscription.endDate;

      const features = userSubscription.subscription.subscriptionFeature || [];
      const feature = features.find((f: any) => f.featureKey === 'MAX_DOCUMENT_SCANS');
      subscriptionLimit = feature ? Number(feature.featureValue) : 1000;

      // 2. Count usage in current subscription period
      documentScanUsage = await UserDocumentScan.count({
        where: {
          userId,
          status: 'SUCCESS',
          createdAt: {
            [Op.gte]: userSubscription.startDate,
          },
        },
      });
      console.log("Document_Scan_Usage" + documentScanUsage);

      remaining = Math.max(0, subscriptionLimit - documentScanUsage);
    }

    // 3. Get recent 5 activity logs
    const recentActivity = await UserDocumentScan.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit: 5,
      attributes: ['id', 'documentType', 'status', 'createdAt', 'metadata'],
    });

    return {
      plan,
      subscriptionLimit,
      documentScanUsage,
      remaining,
      renewalDate,
      recentActivity: recentActivity.map((scan: any) => ({
        id: scan.id,
        documentType: scan.documentType,
        status: scan.status,
        createdAt: scan.createdAt,
        metadata: scan.metadata,
      })),
    };
  }

  /**
   * Get usage summary data for the authenticated user.
   */
  async getUsageSummary(userId: string, startDate?: string, endDate?: string): Promise<any> {
    // 1. Get Active Subscription
    const userSubscription = await UserSubscription.findOne({
      where: {
        userId,
        isDelete: false,
        startDate: { [Op.lte]: new Date() },
      },
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: UserSubscriptionPayment,
          as: 'userSubscriptionPayment',
          required: true,
          where: {
            status: 'Completed',
          },
          order: [['createdAt', 'DESC']],
        },
        {
          model: Subscriptions,
          as: 'subscription',
          required: true,
          include: [
            {
              model: SubscriptionFeature,
              as: 'subscriptionFeature',
              required: false,
            },
          ],
        },
      ],
    });

    let subscriptionLimit = 0;
    let usedThisCycle = 0;
    let remaining = 0;
    let subscriptionStartDate = new Date();

    if (userSubscription && userSubscription.subscription) {
      subscriptionStartDate = userSubscription.startDate;
      const features = userSubscription.subscription.subscriptionFeature || [];
      const feature = features.find((f: any) => f.featureKey === 'MAX_DOCUMENT_SCANS');
      subscriptionLimit = feature ? Number(feature.featureValue) : 1000;

      usedThisCycle = await UserDocumentScan.count({
        where: {
          userId,
          status: 'SUCCESS',
          createdAt: { [Op.gte]: subscriptionStartDate },
        },
      });

      remaining = Math.max(0, subscriptionLimit - usedThisCycle);
    }

    const isCustom = Boolean(startDate && endDate);

    let periodUsage = 0;
    let periodDays = 7;
    let dailyAverage = 0;
    const breakdown: { day: string; date?: string; count: number }[] = [];
    let activityScans: any[] = [];

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    if (isCustom) {
      const customStart = new Date(startDate!);
      customStart.setHours(0, 0, 0, 0);

      const customEnd = new Date(endDate!);
      customEnd.setHours(23, 59, 59, 999);

      periodUsage = await UserDocumentScan.count({
        where: {
          userId,
          status: 'SUCCESS',
          createdAt: { [Op.between]: [customStart, customEnd] },
        },
      });

      const diffMs = Math.abs(customEnd.getTime() - customStart.getTime());
      periodDays = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
      dailyAverage = Math.round((periodUsage / periodDays) * 10) / 10;

      // Group counts by date in JS memory (1 query instead of N queries)
      const scansInPeriod = await UserDocumentScan.findAll({
        where: {
          userId,
          status: 'SUCCESS',
          createdAt: { [Op.between]: [customStart, customEnd] },
        },
        attributes: ['createdAt'],
      });

      const countByDateMap: Record<string, number> = {};
      for (const scan of scansInPeriod) {
        const d = new Date(scan.createdAt);
        const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        countByDateMap[dateKey] = (countByDateMap[dateKey] || 0) + 1;
      }

      const curr = new Date(customStart);
      while (curr <= customEnd) {
        const dateKey = `${curr.getFullYear()}-${String(curr.getMonth() + 1).padStart(2, '0')}-${String(curr.getDate()).padStart(2, '0')}`;
        const dayLabel = periodDays <= 7
          ? dayNames[curr.getDay()]
          : `${curr.getDate()} ${monthNames[curr.getMonth()]}`;

        breakdown.push({
          day: dayLabel,
          date: dateKey,
          count: countByDateMap[dateKey] || 0,
        });

        curr.setDate(curr.getDate() + 1);
      }

      activityScans = await UserDocumentScan.findAll({
        where: {
          userId,
          createdAt: { [Op.between]: [customStart, customEnd] },
        },
        order: [['createdAt', 'DESC']],
        limit: 50,
        attributes: ['id', 'documentType', 'status', 'createdAt', 'metadata'],
      });
    } else {
      // 2. This week usage (last 7 days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      periodUsage = await UserDocumentScan.count({
        where: {
          userId,
          status: 'SUCCESS',
          createdAt: { [Op.gte]: sevenDaysAgo },
        },
      });

      // 3. Daily average (since subscription start)
      const daysSinceStart = Math.max(1, Math.ceil((new Date().getTime() - subscriptionStartDate.getTime()) / (1000 * 60 * 60 * 24)));
      dailyAverage = Math.round(usedThisCycle / daysSinceStart);

      // 4. Last 7 days breakdown
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

        const count = await UserDocumentScan.count({
          where: {
            userId,
            status: 'SUCCESS',
            createdAt: {
              [Op.gte]: dayStart,
              [Op.lt]: dayEnd,
            },
          },
        });

        breakdown.push({
          day: dayNames[date.getDay()],
          date: date.toISOString().split('T')[0],
          count,
        });
      }

      // 5. Recent activity logs (last 20)
      activityScans = await UserDocumentScan.findAll({
        where: { userId },
        order: [['createdAt', 'DESC']],
        limit: 20,
        attributes: ['id', 'documentType', 'status', 'createdAt', 'metadata'],
      });
    }

    const activityLogs = activityScans.map((scan: any) => {
      const createdAt = new Date(scan.createdAt);
      const now = new Date();
      const diffMs = now.getTime() - createdAt.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      let timeLabel: string;
      if (diffDays === 0) {
        timeLabel = `Today, ${createdAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
      } else if (diffDays === 1) {
        timeLabel = `Yesterday, ${createdAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
      } else {
        timeLabel = `${createdAt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}, ${createdAt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
      }

      // Map document types to display colors
      const typeColorMap: Record<string, string> = {
        Aadhaar: 'bg-sky-100 text-sky-700',
        PAN: 'bg-indigo-50 text-indigo-700',
        VoterID: 'bg-blue-50 text-blue-700',
        PDF: 'bg-sky-100 text-sky-700',
        OCR: 'bg-emerald-50 text-emerald-700',
        BATCH: 'bg-indigo-50 text-indigo-700',
      };

      return {
        id: scan.id,
        title: `Scanned ${scan.documentType}`,
        time: timeLabel,
        type: scan.documentType,
        credits: scan.status === 'SUCCESS' ? -1 : 0,
        typeColor: typeColorMap[scan.documentType] || 'bg-slate-100 text-slate-700',
      };
    });

    return {
      usedThisCycle,
      remaining,
      thisWeek: periodUsage,
      dailyAverage,
      last7Days: breakdown,
      activityLogs,
      period: {
        isCustom,
        startDate: startDate || null,
        endDate: endDate || null,
        periodUsage,
        periodDays,
      },
    };
  }
}

export default AccountService;
