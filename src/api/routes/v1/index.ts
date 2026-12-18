import {
  AccountController,
  UserController,
  SubscriptionController,
  SubscriptionFeatureController,
  UserSubscriptionController,
  UserSubscriptionPaymentController,
  TicketController,
  PermissionController,
  RoleController,
  FeatureManagerController,
  DefaultEmailAssignmentController,
  OcrController,
  PaymentController,
  GeminiController,
  DataExtractorController,
  FormPilotController,
  DashboardController,
  UsageController,
  LocationController
} from '@api/controllers';
import RequestDemoController from '@api/controllers/request-demo.controller';
import express from 'express';
import { container } from 'tsyringe';
import documentTypeRouter from '../document-type.route';
import domainRouter from '../domain.route';
import formRouter from '../form.route';
import transferCertificateRouter from '../transfer-certificate.route';
import { SchoolFormRoute } from '../school-form.route';
import { CertificateTemplateRoute } from '../certificate-template.route';
import { SuperAdminRoute } from '../super-admin.route';
import { SchoolTeacherRoute } from '../school-teacher.route';


const router = express.Router();

const userController = container.resolve(UserController);
const accountController = container.resolve(AccountController);
const requestDemoController = container.resolve(RequestDemoController);
const subscriptionController = container.resolve(SubscriptionController);
const userSubscriptionController = container.resolve(UserSubscriptionController);
const userSubscriptionPaymentController = container.resolve(UserSubscriptionPaymentController);
const subscriptionFeatureController = container.resolve(SubscriptionFeatureController);
const ticketController = container.resolve(TicketController);
const permissionController = container.resolve(PermissionController);
const roleController = container.resolve(RoleController);
const featureManagerController = container.resolve(FeatureManagerController);
const defaultEmailAssignmentController = container.resolve(DefaultEmailAssignmentController);
const ocrController = container.resolve(OcrController);


// ... existing code ...

const paymentController = container.resolve(PaymentController);
const geminiController = container.resolve(GeminiController);
const dataExtractorController = container.resolve(DataExtractorController);
const schoolFormRoute = container.resolve(SchoolFormRoute);
const certificateTemplateRoute = container.resolve(CertificateTemplateRoute);
const superAdminRoute = container.resolve(SuperAdminRoute);
const schoolTeacherRoute = container.resolve(SchoolTeacherRoute);
const formPilotController = container.resolve(FormPilotController);
const dashboardController = container.resolve(DashboardController);
const usageController = container.resolve(UsageController);
const locationController = container.resolve(LocationController);

router.use('/users', userController.router);
router.use('/account', accountController.router);
router.use('/request-demo', requestDemoController.router);
router.use('/subscriptions', subscriptionController.router);
router.use('/users/subscriptions', userSubscriptionController.router);
router.use('/users/subscriptions/payments', userSubscriptionPaymentController.router);
router.use('/subscriptions/features', subscriptionFeatureController.router);
router.use('/ticket', ticketController.router);
router.use('/permission', permissionController.router);
router.use('/role', roleController.router);
router.use('/featureManager', featureManagerController.router);
// Duplicate line removed in cleanup
router.use('/default/email/assignment', defaultEmailAssignmentController.router);
router.use('/ocr', ocrController.router);
router.use('/payment', paymentController.router);
router.use('/gemini', geminiController.router);
router.use('/domains', domainRouter);
router.use('/document-types', documentTypeRouter);
router.use('/forms', formRouter);
router.use('/school-forms', transferCertificateRouter);
router.use('/school-forms', schoolFormRoute.router);
router.use('/certificate-templates', certificateTemplateRoute.router);
router.use('/data-extractor', dataExtractorController.router);
router.use('/super-admin', superAdminRoute.router);
router.use('/school-teachers', schoolTeacherRoute.router);
router.use('/form-pilot', formPilotController.router);
router.use('/dashboard', dashboardController.router);
router.use('/usage', usageController.router);
router.use('/location', locationController.router);

export default router;

