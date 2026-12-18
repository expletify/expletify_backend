import Question from "@data/models/question.model";
import { calculateCorrectionPercentage, getFeedback } from "answerica/evaluationUtils";
import { AnswerEvaluationStatus } from "answerica/types/answer-evaluation-status.enum";
import { IEvaluationResult, IValidator } from "answerica/types/evaluation.interface";

export class MultipleChoiceValidator implements IValidator {
    async validate(question: Question, userAnswer: string | string[]): Promise<IEvaluationResult> {
        let score = 0, accuracyPercentage = 0;

        try {
            const correctAnswers = new Set(JSON.parse(`${question.correctAnswer ?? "[]"}`));
            const userAnswersSet = new Set(JSON.parse(`${userAnswer ?? "[]"}`));

            const isCorrect = userAnswersSet.size === correctAnswers.size &&
                [...userAnswersSet].every(answer => correctAnswers.has(answer));

            // Calculate the number of correct answers
            const numberOfCorrectOptions = [...correctAnswers]?.length ?? 0;
            const numberOfCorrectAnswers = [...userAnswersSet]?.filter(answer => correctAnswers.has(answer))?.length;

            // Determine correction status
            let status: AnswerEvaluationStatus;
            if (userAnswer?.length === 0) {
                status = AnswerEvaluationStatus.NotAnswered;
            } else if (isCorrect) {
                status = AnswerEvaluationStatus.Correct;
            } else if (numberOfCorrectAnswers > 0) {
                status = AnswerEvaluationStatus.PartiallyCorrect;
            } else {
                status = AnswerEvaluationStatus.Incorrect;
            }

            if (status === AnswerEvaluationStatus.PartiallyCorrect) {
                // Calculate score
                const marksPerAnswer = question.marks / numberOfCorrectOptions;
                score = numberOfCorrectAnswers * marksPerAnswer;
                accuracyPercentage =
                    calculateCorrectionPercentage(numberOfCorrectAnswers, numberOfCorrectOptions);

            } else if (isCorrect) {
                score = question.marks;
                accuracyPercentage = 100;
            }

            return {
                status,
                finalMarks: score,
                accuracyPercentage,
                resultComments: getFeedback(status)
            };
        } catch (e) {
            console.log(e);
            throw e;
        }
    }
}