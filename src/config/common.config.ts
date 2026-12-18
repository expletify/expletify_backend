import { z } from 'zod';

const envVarsSchema = z.object({
  PORT: z.coerce.string().default('3000'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DB_CONNECTION_STRING: z.string().min(1),
  DB_USERNAME: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_TARGETDATABASE: z.string().min(1),
  DB_HOST: z.string().min(1),
  DB_PORT: z.string().min(1),
  DB_DIALECT: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  CACHE_EXP_TIME: z.string().min(1),
  SMTP_SERVICE: z.string().min(1),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.string().min(1),
  SMTP_USERNAME: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  EMAIL_FROM: z.string().min(1),
  FRONTEND_APP_URL: z.string().min(1),
});

const parsedEnvVariables = envVarsSchema.safeParse(process.env);

if (!parsedEnvVariables.success) {
  console.log(parsedEnvVariables.error);
  throw new Error('There is an error with the server environment variables');
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envVarsSchema> {}
  }
}

export default parsedEnvVariables.data;
