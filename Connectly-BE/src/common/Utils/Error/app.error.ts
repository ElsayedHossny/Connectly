class HttpAppError extends Error {
  public status: number;
  public data: object;
  public code: string;
  constructor(
    message: string = "Internal Server Error",
    status: number = 400,
    data: object = {},
    code: string = "BAD_REQUEST",
  ) {
    super(message);
    this.status = status;
    this.data = data;
    this.code = code;
  }
}
export default HttpAppError;
