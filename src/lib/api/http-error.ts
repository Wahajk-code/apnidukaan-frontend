export interface ApiErrorShape {
  statusCode: number;
  code: string;
  message: string;
  details?: unknown;
}

export class ApiClientError extends Error {
  statusCode: number;
  code: string;
  details?: unknown;

  constructor(shape: ApiErrorShape) {
    super(shape.message);
    this.name = "ApiClientError";
    this.statusCode = shape.statusCode;
    this.code = shape.code;
    this.details = shape.details;
  }
}
