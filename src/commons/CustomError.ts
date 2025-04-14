export default class CustomError extends Error {
  constructor(
    public statusCode: number,
    public data: { code: string; message: string; options?: ErrorOptions }
  ) {
    super(data.message, data.options);
  }
}
