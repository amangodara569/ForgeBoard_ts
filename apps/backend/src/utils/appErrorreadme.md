suppose user sends a request 
GET /api/issues/123

Your backend tries to find issue 123 in MongoDB.

But that issue doesn't exist.

What should your backend do?

It should return something like:
{
  "success": false,
  "message": "Issue not found"
}
The old approach
Previously, your controller might look something like this:
const issue = await issueService.getIssue(id);

if (!issue) {
  return res.status(404).json({
    success: false,
    message: "Issue not found",
  });
}

return res.status(200).json({
  success: true,
  data: issue,
});
This works. But imagine having 20 controllers and each controller handling 5 different errors.

You'll repeatedly write:
- res.status(400).json(...)
- res.status(404).json(...)
- res.status(409).json(...)
- res.status(500).json(...)
Now you have two problems:
1. Every controller might return errors in a slightly different format.
2. Your controllers become full of error-handling code instead of focusing on their actual job.
The solution: Let services throw errors, and let one centralized middleware handle them.

What exactly is AppError?
First, understand JavaScript's built-in Error.
PROBLEM IS IT DOESNT ANYTHING ABOUT HTTP

