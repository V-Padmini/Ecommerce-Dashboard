import { AppError } from "../errors";
import { logger } from "../services/logger";

export const handleError = (err: unknown): never => {
  if (err instanceof AppError) {
    logger.error(err.message, { code: err.code });
    throw err;
  }

  logger.error("Unexpected Error", err);
  throw new AppError("Something went wrong");
};