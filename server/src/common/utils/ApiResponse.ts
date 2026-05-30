export class ApiResponse<T = unknown> {
    statusCode : number;
    message : string;
    success : boolean;
    data ?: T;

    constructor(
        statusCode : number,
        message : "Something went wrong",
        data ?: T
    )
    {
        this.statusCode = statusCode;
        this.message = message;
        this.success = this.statusCode < 400;
        this.data = data
    }
}