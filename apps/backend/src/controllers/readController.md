GET /api/v1/issues
        |
        v
app.ts
        |
        v
issues.routes.ts
        |
        v
issues.controller.ts
        |
        v
Response


In production backends, a controller has a strict boundary: it is the only layer that knows HTTP exists (req, res, status codes, headers, query strings). It should never contain business rules or database queries. Its job is strictly to unpack HTTP input, call a service, and format the HTTP output.


//zod middleware
1. The Problem
TypeScript only checks types at compile time—the moment your code compiles to JavaScript and runs, all TypeScript types vanish. If a client sends GET /api/v1/issues?status=banana or a malformed JSON body, TypeScript cannot stop it. Writing manual if (typeof ...) checks inside every controller does not scale once you add POST and PATCH endpoints with 6–10 fields.

2. The Intuition
Think of Zod validation middleware as a bouncer at the door with a strict guest list (the schema). The bouncer checks every incoming request before it ever reaches your controller. If the data is invalid, the bouncer rejects it immediately with a 400 error. Your controller only ever sees clean, verified data.