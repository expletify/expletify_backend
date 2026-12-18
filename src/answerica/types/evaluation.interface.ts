import Question from "@data/models/question.model";
import { AnswerEvaluationStatus } from "./answer-evaluation-status.enum";

export interface IEvaluationResult {
    status: AnswerEvaluationStatus;
    finalMarks: number;
    accuracyPercentage: number;
    resultComments?: string;
}


export interface IValidator {
    // eslint-disable-next-line no-unused-vars
    validate(question: Question, userAnswer: string | string[]): Promise<IEvaluationResult>;
}

