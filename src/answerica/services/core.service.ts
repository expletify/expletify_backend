// services/test-evaluation.service.ts
import { FindOptions } from 'sequelize';
import { GenericRepository } from '@data/repository';
import Test from '@data/models/test.model';
import { TestQuestionAnswer } from '@data/models/test-question-answer.model';
import { nameof } from 'ts-simple-nameof';
import { injectable } from 'tsyringe';
import { TestResult } from '@data/models/test-result.model';
import { TestLink } from '@data/models/test-link.model';

@injectable()
export class CoreService {
    testRepository: GenericRepository<Test>;
    testLinkRepository: GenericRepository<TestLink>;
    testResultRepo: GenericRepository<TestResult>;
    testQuestionAnswerRepo: GenericRepository<TestQuestionAnswer>;
    constructor(
    ) {
        this.testRepository = new GenericRepository(Test);
        this.testLinkRepository = new GenericRepository(TestLink);
        this.testResultRepo = new GenericRepository(TestResult);
        this.testQuestionAnswerRepo = new GenericRepository(TestQuestionAnswer);
    }

    async getLink(testLinkId: string): Promise<TestLink> {

        const result = await this.testLinkRepository.getById(testLinkId);

        if (result.isFailure) {
            throw new Error(result.error?.message);
        }

        return result.value!;
    }

    async getTest(testId: string): Promise<Test> {

        const result = await this.testRepository.getById(testId, [nameof<Test>(x => x.questions)]);

        if (result.isFailure) {
            throw new Error(result.error?.message);
        }

        return result.value!;
    }

    async getUserAnswers(testId: string, userId: string): Promise<TestQuestionAnswer[]> {

        const result = await this.testQuestionAnswerRepo.find(
            {
                where: { testId, userId },
            } as FindOptions<TestQuestionAnswer>);

        if (result.isFailure) {
            return [];
        }

        return result.value!;
    }

    async getAnonymousUserAnswers(testId: string, testLinkId: string, anonymousUserId: string): Promise<TestQuestionAnswer[]> {

        const result = await this.testQuestionAnswerRepo.find(
            {
                where: {
                    testId,
                    testLinkId,
                    testLinkAnonymousUserId: anonymousUserId
                },
            } as FindOptions<TestQuestionAnswer>);

        if (result.isFailure) {
            return [];
        }

        return result.value!;
    }

    async saveEvaluation(questionAnswer: { id: string, updateModel: Partial<TestQuestionAnswer> }[]) {
        await this.testQuestionAnswerRepo.updateBulk(questionAnswer);
    }

    async saveTestResult(testResult: Partial<TestResult>) {
        await this.testResultRepo.create(testResult as TestResult);
    }
}
