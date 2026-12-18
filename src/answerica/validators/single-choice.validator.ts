import Question from "@data/models/question.model";
import { getFeedback } from "answerica/evaluationUtils";
import { AnswerEvaluationStatus } from "answerica/types/answer-evaluation-status.enum";
import { IValidator, IEvaluationResult } from "answerica/types/evaluation.interface";

export class SingleChoiceValidator implements IValidator {
    async validate(question: Question, userAnswer: string | string[]): Promise<IEvaluationResult> {
        let isCorrect = false;

        if (userAnswer && typeof userAnswer === 'string') {
            isCorrect = question.correctAnswer.includes(userAnswer);
        }

        // Determine correction status
        let status: AnswerEvaluationStatus;
        if (!userAnswer || userAnswer?.length === 0) {
            status = AnswerEvaluationStatus.NotAnswered;
        } else if (isCorrect) {
            status = AnswerEvaluationStatus.Correct;
        } else {
            status = AnswerEvaluationStatus.Incorrect;
        }


        return {
            status,
            finalMarks: isCorrect ? question.marks : 0,
            accuracyPercentage: isCorrect ? 100 : 0,
            resultComments: getFeedback(status),
        };
    }
}