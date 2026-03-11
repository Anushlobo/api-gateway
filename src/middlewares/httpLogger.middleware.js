import logger from "../config/logger.js";
import { pinoHttp } from "pino-http";
export const httpLogger=pinoHttp({
    logger,
});