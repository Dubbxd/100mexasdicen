import type { ArgumentsHost, ExceptionFilter} from "@nestjs/common";
import { Catch, HttpException } from "@nestjs/common";
import type { Response } from "express";
import { DomainError } from "../errors/domain-error";

@Catch()
export class DomainExceptionFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (error instanceof DomainError) {
      return response.status(error.status).json({
        error: {
          code: error.code,
          message: error.message,
          details: error.details
        }
      });
    }

    if (error instanceof HttpException) {
      return response.status(error.getStatus()).json({
        error: {
          code: "http_error",
          message: error.message,
          details: error.getResponse()
        }
      });
    }

    return response.status(500).json({
      error: {
        code: "internal_error",
        message: "Unexpected server error"
      }
    });
  }
}
