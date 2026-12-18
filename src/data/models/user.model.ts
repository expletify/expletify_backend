import { AutoMap } from '@automapper/classes';
import bcrypt from 'bcryptjs';
import { AccountStatus, Gender } from '../../utils';
import {
  Table,
  Column,
  DataType,
  BeforeCreate,
  BeforeUpdate,
  HasMany,
  Default,
  BelongsToMany,
  Index,
  HasOne,
} from 'sequelize-typescript';
import { TimeStampModel } from './audit/timestamp.model';;
import { Role } from './role.model';
import { UserRole } from './user-role.model';
import { nameof } from 'ts-simple-nameof';
import { Ticket } from './ticket.model';
import UserSubscription from './subscription/user-subscription.model';
import UserSubscriptionPayment from './subscription/user-subscription-payment.model';

@Table({
  indexes: [
    {
      name: 'idx_user_email',
      fields: [nameof<User>((x) => x.email)],
      unique: true,
    },
    {
      name: 'idx_user_mobile',
      fields: [nameof<User>((x) => x.mobile)],
      unique: true,
    },
    {
      name: 'idx_user_first_name',
      fields: [nameof<User>((x) => x.firstName)],
    },
    {
      name: 'idx_user_last_name',
      fields: [nameof<User>((x) => x.lastName)],
    },
  ],
})
class User extends TimeStampModel<User> {
  @AutoMap()
  @Index
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    validate: {
      is: {
        args: /^[a-zA-Z]+$/, // Only alphabets allowed.
        msg: 'First name can only contain alphabets.', // Include msg inside 'is' object
      },
    },
  })
  firstName!: string;

  @AutoMap()
  @Index
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
    validate: {
      is: {
        args: /^[a-zA-Z]+$/, // Only alphabets allowed.
        msg: 'Last name can only contain alphabets.',
      },
    },
  })
  lastName!: string;

  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(Gender)),
    allowNull: true,
  })
  public gender!: Gender;

  @AutoMap()
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  dateOfBirth?: Date;

  @AutoMap()
  @Column({
    type: DataType.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      is: {
        args: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        msg: 'Please provide a valid email address.',
      },
    },
  })
  email!: string;


  @AutoMap()
  @Column({
    type: DataType.STRING(20),
    allowNull: true,
    unique: true,
    validate: {
      is: {
        args: /^[0-9]{10}$/, // Only 10-digit numbers without spaces allowed.
        msg: 'Mobile number must be 10 digits without spaces.',
      },
    },
  })
  mobile!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(1000),
    allowNull: false,
  })
  password!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(50),
    allowNull: true,
    validate: {
      is: {
        args: /^[a-zA-Z0-9 ]+$/, // Alphanumeric and spaces allowed, no special characters.
        msg: 'Company name can only contain alphanumeric characters and spaces.',
      },
    },
  })
  company?: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(50),
    allowNull: true,
  })
  companyRole?: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(100),
    allowNull: true,
    validate: {
      is: {
        args: /^[a-zA-Z\s]*$/, // only letters and spaces
        msg: 'State can only contain alphabets and spaces.',
      },
    },
  })
  state?: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(100),
    allowNull: true,
    validate: {
      is: {
        args: /^[a-zA-Z\s]*$/, // only letters and spaces
        msg: 'City can only contain alphabets and spaces.',
      },
    },
  })
  city?: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(10),
    allowNull: true,
  })
  pincode?: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(50),
    allowNull: true,
    defaultValue: 'personal',
  })
  accountType?: string;

  @Default(false)
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
  })
  isEmailVerified!: boolean;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  resetPasswordToken?: string;

  @Default(AccountStatus.Active)
  @Column({
    type: DataType.ENUM(...Object.values(AccountStatus)),
    allowNull: false,
  })
  status!: AccountStatus;

  @AutoMap()
  @Column({ type: DataType.VIRTUAL })
  userRoleIds: string[];

  @BelongsToMany(() => Role, () => UserRole)
  userRole?: Role[];

  @HasMany(() => Ticket)
  tickets!: Ticket[];

  @HasOne(() => UserSubscription)
  public userSubscription!: UserSubscription;

  @HasOne(() => UserSubscriptionPayment)
  public subscriptionPayment!: UserSubscriptionPayment;

  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(user: User) {
    if (user.changed('password')) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  }
}

export default User;
