import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  GATEWAY_URL: string;
}

const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    GATEWAY_URL: joi.string().required(),
  })
  .unknown(true);

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const { error, value } = envsSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error ${error.message}`);
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
  gatewayUrl: envVars.GATEWAY_URL,
};
