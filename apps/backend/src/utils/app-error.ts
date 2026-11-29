export class AppError extends Error{
    public readonly statusCode : number;
    public readonly isOptional : boolean;

    constructor(statusCode: number, isOptional: true, message: string) {
        super(message);
        // What exactly is AppError?
        // First, understand JavaScript's built-in Error.
        this.statusCode = statusCode;
        this.isOptional = isOptional;
//     This tells our application that this is an expected application-level error.

// For example:
// - Issue not found.
// - User not found.
// - Duplicate bookmark.
// - Invalid input.

        Object.setPrototypeOf(this, AppError.prototype);
        Error.captureStackTrace(this, AppError.constructor);
    }
}