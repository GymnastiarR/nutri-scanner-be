export default class CustomError extends Error {
    constructor(
        public statusCode: number,
        public data: { code: string; message: string }
    ) {
        super(data.message);
    }
}
