# AppError and error handling

## What `AppError` does

`AppError` extends JavaScript's built-in `Error` class. It keeps the usual error message and adds a `statusCode`, which lets the error middleware choose the HTTP status to return. It also stores an `isOptional` value, but the current error middleware does not use that value.

For example, `new AppError(404, true, "Issue not found")` represents an expected not-found error with HTTP status 404 and the message "Issue not found".

## Request flow for an issue lookup

For `GET /api/v1/issues/:id`:

1. `src/app.ts` mounts the issues router at `/api/v1/issues`.
2. `src/routes/issue.routes.ts` maps `/:id` to `getIssueByIdHandler`.
3. `src/controllers/issue.controller.ts` validates the ID and calls `getIssueById`. If the ID is invalid, the controller returns a 400 response. If an issue is found, it returns a 200 response.
4. `src/services/issue.service.ts` looks up the issue. If it is missing, the service throws `AppError(404, true, "Issue not found")`; otherwise, it returns the issue.
5. Express forwards the thrown error from the async handler to `src/middlewares/error.middleware.ts`. That middleware recognizes `AppError` and responds with its status code and message. Other unexpected errors are logged and receive a generic 500 response.

## What changed from the earlier setup

Previously, the service could return either an issue or `null`. The controller checked for `null` and constructed the 404 response itself.

Now, the service throws `AppError` when the issue is missing, and the shared error middleware formats the 404 response. The controller no longer checks for a missing issue or builds that 404 response. This keeps the not-found decision in the service and centralizes error responses in the middleware.
