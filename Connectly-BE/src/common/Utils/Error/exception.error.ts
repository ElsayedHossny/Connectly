import HttpAppError from "./app.error.js";

export class BadRequestException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "BAD_REQUEST" } }: { data?: object } = {},
  ) {
    super(message, 400, data, "BAD_REQUEST");
  }
}

export class UnauthorizedException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "UNAUTHORIZED" } }: { data?: object } = {},
  ) {
    super(message, 401, data, "UNAUTHORIZED");
  }
}

export class ForbiddenException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "FORBIDDEN" } }: { data?: object } = {},
  ) {
    super(message, 403, data, "FORBIDDEN");
  }
}

export class NotFoundException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "NOT_FOUND" } }: { data?: object } = {},
  ) {
    super(message, 404, data, "NOT_FOUND");
  }
}

export class ConflictException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "CONFLICT" } }: { data?: object } = {},
  ) {
    super(message, 409, data, "CONFLICT");
  }
}

export class UnprocessableEntityException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "UNPROCESSABLE_ENTITY" } }: { data?: object } = {},
  ) {
    super(message, 422, data, "UNPROCESSABLE_ENTITY");
  }
}

export class TooManyRequestsException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "TOO_MANY_REQUESTS" } }: { data?: object } = {},
  ) {
    super(message, 429, data, "TOO_MANY_REQUESTS");
  }
}

export class InternalServerErrorException extends HttpAppError {
  constructor(
    message: string,
    { data = { message: "INTERNAL_SERVER_ERROR" } }: { data?: object } = {},
  ) {
    super(message, 500, data, "INTERNAL_SERVER_ERROR");
  }
}
