import * as joi from "joi";
import "dotenv/config";

type ReturnEnviromentVars = {
  PORT: number;
  DB_Host: string;
  DB_PORT: number;
  DB_USER: string;
  DB_PASWORD: string;
  DB_Name: string;
};
type ValidationEnviromentVar = {
  error: joi.ValidationError | undefined;
  value: ReturnEnviromentVars;
};

function validateEnvVars(vars: NodeJS.ProcessEnv): ValidationEnviromentVar {
  const envSchem = joi
    .object({
      PORT: joi.number().required(),
      DB_HOST: joi.string().required(),
      DB_PORT: joi.number().default(3306),
      DB_USER: joi.string().required(),
      DB_PASWORD: joi.string().allow("").optional(),
      DB_NAME: joi.string().required(),
    })
    .unknown(true);
  const { error, value } = envSchem.validate(vars);
  return { error, value };
}

const loadEnvVars = (): ReturnEnviromentVars => {
  const result = validateEnvVars(process.env);
  if (result.error) {
    throw new Error(
      `Error validating enviroment variable: ${result.error.message}`
    );
  }
  const value = result.value;

  return {
    PORT: value.PORT,
    DB_Host: value.DB_Host,
    DB_PORT: value.DB_PORT,
    DB_PASWORD: value.DB_PASWORD,
    DB_USER: value.DB_USER,
    DB_Name: value.DB_Name,
  };
};
const envs = loadEnvVars();
export default envs;
