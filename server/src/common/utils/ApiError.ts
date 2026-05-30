export class ApiError extends Error {
    statusCode : number;
    data : any;
    success : boolean;
    errors : unknown[];
    // stack : string | undefined;

    constructor(
        statusCode : number,
        message = "Something Went wrong",
        errors : unknown[] = [],
        stack = ""
    ){
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors
        this.success = false

        if(stack)
        {
            this.stack = stack
        }
        else
        {
            Error.captureStackTrace(this,this.constructor)
        }
    }
}