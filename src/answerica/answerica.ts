// services/test-evaluation.service.ts
import { inject, injectable } from 'tsyringe';
import { TestEvaluationService } from './services/evaluation.service';
import { SubmitTestRequestDTO } from '@dtos/request';
import { TestParticipantType } from './types/test-participant-type.enum';
import { getParticipantType } from './evaluationUtils';

@injectable()
export class Answerica {
  // eslint-disable-next-line no-unused-vars
  constructor(@inject(TestEvaluationService) private testEvaluationService: TestEvaluationService) {}

  async evaluate(data: SubmitTestRequestDTO): Promise<void | Error> {
    const { testId, userId, testLinkId, testLinkAnonymousUserId } = data;
    const participant = getParticipantType(userId, testLinkAnonymousUserId);

    if (participant === TestParticipantType.RegisteredUser) {
      return this.testEvaluationService.evaluateTestResult(testId, userId);
    }
    return this.testEvaluationService.evaluateAnonymousTestResult(testId, testLinkId, testLinkAnonymousUserId);
  }
}
