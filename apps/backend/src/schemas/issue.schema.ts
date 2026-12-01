import { z } from 'zod';

export const issueStatusSchema = z.enum(['open', 'in-progress', 'resolved', 'closed']);

export const getIssueQuerySchema = z.object({
    status:issueStatusSchema.optional(),
})
