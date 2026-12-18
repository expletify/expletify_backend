/* eslint-disable @typescript-eslint/no-var-requires */
require('ts-node/register');
const dotenv = require('dotenv');
dotenv.config();
const configs = require('./common.config.ts').default;

module.exports = {
  username: configs.DB_USERNAME,
  password: configs.DB_PASSWORD,
  database: configs.DB_TARGETDATABASE,
  host: configs.DB_HOST,
  port: configs.DB_PORT,
  dialect: 'mysql',
};
