import { Sequelize } from 'sequelize-typescript';
import User from './user.model';
import { UserRole } from './user-role.model';
import { RequestDemo } from './request-demo.model';
import UserSubscription from './subscription/user-subscription.model';
import SubscriptionFeature from './subscription/subscription-feature.model';
import UserSubscriptionLimit from './subscription/user-subscription-limit.model';
import Subscriptions from './subscription/subscription.model';
import UserSubscriptionPayment from './subscription/user-subscription-payment.model';
import { Ticket } from './ticket.model';
import { TicketLog } from './ticket-log.model';
import { Permission } from './permission.model';
import { RolePermission } from './role-permission.model';
import { Role } from './role.model';
import { FeatureManager } from './feature-manager.model';
import DefaultEmailAssignment from './default-email-assignment.model';
import { UserDocumentScan } from './user-document-scan.model';
import { Domain } from './domain.model';
import { Form } from './form.model';
import { FormPage } from './form-page.model';
import { DocumentType } from './document-type.model';
import { DocumentField } from './document-field.model';
import { FormField } from './form-field.model';
import { FormRequiredDocument } from './form-required-document.model';
import { SchoolMaster } from './school-master.model';
import { StudentIdCardDetails } from './student-id-card-details.model';
import { StudentAdmission } from './student-admission.model';
import { SchoolAdmin } from './school-admin.model';
import { CertificateTemplate } from './certificate-template.model';
import { CertificateField } from './certificate-field.model';
import { StudentAdmissionDetailsLingual } from './student-admission-details-lingual.model';
import { SchoolTeacher } from './school-teacher.model';
import { DocumentGenerationLog } from './document-generation-log.model';
import { TransferCertificate } from './transfer-certificate.model';
import { State } from './state.model';
import { City } from './city.model';

const db = process.env;
const sequelize = new Sequelize({
  username: db.DB_USERNAME,
  password: db.DB_PASSWORD,
  database: db.DB_TARGETDATABASE,
  host: db.DB_HOST,
  port: Number(db.DB_PORT),
  dialect: 'mysql',
  models: [
    User,
    Role,
    UserRole,
    RequestDemo,
    Ticket,
    TicketLog,
    Subscriptions,
    UserSubscription,
    UserSubscriptionPayment,
    SubscriptionFeature,
    UserSubscriptionLimit,
    Permission,
    RolePermission,
    FeatureManager,
    DefaultEmailAssignment,
    UserDocumentScan,
    Domain,
    Form,
    FormPage,
    DocumentType,
    DocumentField,
    FormField,
    FormRequiredDocument,
    SchoolMaster,
    StudentIdCardDetails,
    StudentAdmission,
    SchoolAdmin,
    CertificateTemplate,
    CertificateField,
    StudentAdmissionDetailsLingual,
    SchoolTeacher,
    DocumentGenerationLog,
    TransferCertificate,
    State,
    City
  ],
  dialectModule: require('mysql2'),
});

export { sequelize, Sequelize };

