// services/test-evaluation.service.ts
import { inject, injectable } from 'tsyringe';
import { CoreService } from './core.service';
import { ValidatorFactory } from 'answerica/factory/test-validation.factory';
import { TestQuestionAnswer } from '@data/models/test-question-answer.model';
import { TestResult } from '@data/models/test-result.model';
import { AnswerEvaluationStatus } from 'answerica/types/answer-evaluation-status.enum';
import { getFeedbackByPerformance } from 'answerica/evaluationUtils';
import { UserContext } from '@utils/context';

@injectable()
export class TestEvaluationService {
  // eslint-disable-next-line no-unused-vars
  constructor(@inject(CoreService) private coreService: CoreService) {}

  async evaluateTestResult(testId: string, userId: string): Promise<void | Error> {
    const evaluationResults: { id: string; updateModel: Partial<TestQuestionAnswer> }[] = [];
    const test = await this.coreService.getTest(testId);
    const testQuestions = test.testSections.flatMap((x) => x.questions);

    const isCorrect = (evaluationStatus: AnswerEvaluationStatus): boolean =>
      evaluationStatus === AnswerEvaluationStatus.Correct ||
      evaluationStatus === AnswerEvaluationStatus.PartiallyCorrect;

    const testResult: Partial<TestResult> = {
      testId: testId,
      userId: userId,
      totalQuestions: testQuestions?.length ?? 0,
      correctAnswersCount: 0,
      score: 0,
      outOf: 0,
      correctionPercentage: 0,
      isPassed: false,
      feedback: 'No feedback',
      completedAt: new Date(),
    };

    const userAnswers = await this.coreService.getUserAnswers(testId, userId);

    for (const question of testQuestions) {
      const userAnswerDetail = userAnswers.find((a) => a.questionId === question.id);
      const userAnswer = userAnswerDetail?.answerText;
      const validator = ValidatorFactory.createValidator(question.type);

      if (validator) {
        const result = await validator.validate(question, userAnswer!);

        if (userAnswerDetail?.id) {
          evaluationResults.push({
            id: userAnswerDetail.id,
            updateModel: { testId, userId, ...result },
          });

          testResult.score! += result.finalMarks;
          testResult.correctAnswersCount! += isCorrect(result.status) ? 1 : 0;
        }

        testResult.outOf! += question.marks;
      }
    }

    if (testResult.correctAnswersCount && testResult.totalQuestions) {
      testResult.correctionPercentage! = (testResult.correctAnswersCount / testResult.totalQuestions) * 100;

      testResult.feedback = getFeedbackByPerformance(testResult.correctionPercentage!);
      testResult.isPassed! = testResult.score! >= test.cutoffScore!;
    }

    await this.coreService.saveEvaluation(evaluationResults);
    await this.coreService.saveTestResult(testResult);
  }

  async evaluateAnonymousTestResult(
    testId: string,
    testLinkId: string,
    anonymousUserId: string,
  ): Promise<void | Error> {
    const evaluationResults: { id: string; updateModel: Partial<TestQuestionAnswer> }[] = [];
    const test = await this.coreService.getTest(testId);
    const testLink = await this.coreService.getLink(testLinkId);
    const testQuestions = test.testSections.flatMap((x) => x.questions);

    const isCorrect = (evaluationStatus: AnswerEvaluationStatus): boolean =>
      evaluationStatus === AnswerEvaluationStatus.Correct ||
      evaluationStatus === AnswerEvaluationStatus.PartiallyCorrect;

    const testResult: Partial<TestResult> = {
      testId: testId,
      testLinkId: testLinkId,
      testLinkAnonymousUserId: anonymousUserId,
      totalQuestions: testQuestions?.length ?? 0,
      correctAnswersCount: 0,
      score: 0,
      outOf: 0,
      correctionPercentage: 0,
      isPassed: false,
      feedback: 'No feedback',
      completedAt: new Date(),
    };

    const userAnswers = await this.coreService.getAnonymousUserAnswers(testId, testLinkId, anonymousUserId);

    for (const question of testQuestions) {
      const userAnswerDetail = userAnswers.find((a) => a.questionId === question.id);
      const userAnswer = userAnswerDetail?.answerText;
      const validator = ValidatorFactory.createValidator(question.type);

      if (validator) {
        const result = await validator.validate(question, userAnswer!);

        if (userAnswerDetail?.id) {
          evaluationResults.push({
            id: userAnswerDetail.id,
            updateModel: {
              testId,
              testLinkId,
              testLinkAnonymousUserId: anonymousUserId,
              ...result,
            },
          });

          testResult.score! += result.finalMarks;
          testResult.correctAnswersCount! += isCorrect(result.status) ? 1 : 0;
        }

        testResult.outOf! += question.marks;
      }
    }

    if (testResult.correctAnswersCount && testResult.totalQuestions) {
      testResult.correctionPercentage! = (testResult.correctAnswersCount / testResult.totalQuestions) * 100;

      testResult.feedback = getFeedbackByPerformance(testResult.correctionPercentage!);
      testResult.isPassed! = testResult.score! >= test.cutoffScore!;
    }

    // save inviter as createdBy so that details returned for him
    testResult.createdById = testLink.createdById;
    testResult.updatedById = testLink.updatedById;

    await UserContext.setId(testLink.createdById!);

    await this.coreService.saveEvaluation(evaluationResults);
    await this.coreService.saveTestResult(testResult);
  }
}
