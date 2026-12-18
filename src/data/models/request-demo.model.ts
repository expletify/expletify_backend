import { Table, Column, DataType, Default } from 'sequelize-typescript';
import { AutoMap } from '@automapper/classes';
import { TimeStampModel } from './audit/timestamp.model';
import { RequestStatus } from '@utils';
import { nameof } from 'ts-simple-nameof';

@Table({
  indexes: [
    {
      name: 'idx_req_demo_user_email',
      fields: [nameof<RequestDemo>((x) => x.email)],
    },
    {
      name: 'idx_req_demo_user_mobile',
      fields: [nameof<RequestDemo>((x) => x.mobile)],
    },
  ],
})
class RequestDemo extends TimeStampModel<RequestDemo> {
  @AutoMap()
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
    type: DataType.STRING(100),
    allowNull: false,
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
    type: DataType.STRING(50),
    allowNull: false,
    validate: {
      is: {
        args: /^[a-zA-Z0-9 ]+$/, // Alphanumeric and spaces allowed, no special characters.
        msg: 'Company name can only contain alphanumeric characters and spaces.',
      },
    },
  })
  company!: string;

  @AutoMap()
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  companySize!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  roleInCompany!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  message!: string;

  @AutoMap()
  @Column({
    type: DataType.STRING(500),
    allowNull: true,
  })
  comments!: string;

  @Default(RequestStatus.Active)
  @AutoMap()
  @Column({
    type: DataType.ENUM(...Object.values(RequestStatus)),
    allowNull: false,
  })
  status!: RequestStatus;
}
export { RequestDemo };
