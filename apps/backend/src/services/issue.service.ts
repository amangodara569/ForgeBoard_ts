import {findIssueById, findAllIssues} from "../repository/issue.repository";
import type {Issue, IssueStatus} from "../types/issues.types";
import { AppError } from "../utils/app-error"

export const getAllIssues = async (status?: IssueStatus): Promise<Issue[]> =>{
    //here status?: IssueStatus used as a filter 
    const issues = await findAllIssues();
    if (status) {
        return issues.filter((issue) => issue.status === status);
    }
    return issues;
}

export const getIssueById = async (id: string): Promise<Issue> => {
    const issue = await findIssueById(id);
    if(!issue) {
        throw new AppError(404, true, "Issue not found");
    }
    return issue;
}

//are just db commands , commands logic are stored in repository and the service layer is just a wrapper around the repository layer to provide a clean interface for the controllers to interact with the repository layer.
