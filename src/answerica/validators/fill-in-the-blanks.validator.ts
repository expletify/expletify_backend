import Question from '@data/models/question.model';
import { getFeedback } from 'answerica/evaluationUtils';
import { AnswerEvaluationStatus } from 'answerica/types/answer-evaluation-status.enum';
import { IEvaluationResult, IValidator } from 'answerica/types/evaluation.interface';

export class FillInTheBlankValidator implements IValidator {
  async validate(question: Question, userAnswer: string | string[]): Promise<IEvaluationResult> {
    let score = 0,
      accuracyPercentage = 0;

    try {
      const correctAnswer = question.correctAnswer;
      const isCorrect = userAnswer === correctAnswer;

      // Determine correction status
      let status: AnswerEvaluationStatus;
      if (!userAnswer || userAnswer.length === 0) {
        status = AnswerEvaluationStatus.NotAnswered;
      } else if (isCorrect) {
        status = AnswerEvaluationStatus.Correct;
      } else {
        status = AnswerEvaluationStatus.Incorrect;
      }

      if (isCorrect) {
        score = question.marks;
        accuracyPercentage = 100;
      }

      return {
        status,
        finalMarks: score,
        accuracyPercentage,
        resultComments: getFeedback(status),
      };
    } catch (e) {
      console.log(e);
      throw e;
    }
  }
}
