import express, { Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import 'express-async-errors';
import v1_routes from '@api/routes/v1';
import { authenticateUser, errorHandler, transformResponseMiddleware } from '@api/middlewares';
import { passportConfigured } from '@config';
import httpContext from 'express-http-context';

const app: Express = express();

//set security HTTP headers
app.use(helmet());

//Json parser
app.use(express.json({ limit: '50mb' }));

//urlencode parser
app.use(
  express.urlencoded({
    extended: true,
    limit: '50mb',
  }),
);

// enable cors
app.use(cors());
app.options('*', cors());

// gzip compression
app.use(compression());

// jwt authentication
app.use(passportConfigured.initialize());

//use context to store req scoped data
app.use(httpContext.middleware);

//force authentication for all routes except login, signup
app.use(authenticateUser);

// transform response bfor errors
app.use(transformResponseMiddleware);

//routes
app.use('/api/v1', v1_routes);

// handle error
app.use(errorHandler);

//swagger
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

module.exports = app;
