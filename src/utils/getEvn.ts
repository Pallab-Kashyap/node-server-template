import APIError from "./APIError.js";

const getEnv = (key: string) => {
  if (!key)
    throw APIError.internal(`Key must be provided as parameter to get env`);

  const env = process.env[key];

  if (!env) throw APIError.internal(`ENV missing for key: ${key}`);

  return env;
};

export default getEnv
