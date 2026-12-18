// evaluationUtils.ts

import { AnswerEvaluationStatus } from "./types/answer-evaluation-status.enum";
import { TestParticipantType } from "./types/test-participant-type.enum";

export function calculateCorrectionPercentage
    (numberOfCorrectAnswers: number, numberOfCorrectOptions: number): number {
    if (numberOfCorrectOptions === 0) return 0;
    return (numberOfCorrectAnswers / numberOfCorrectOptions) * 100;
};

export function getFeedback(status: AnswerEvaluationStatus): string {
    switch (status) {
        case AnswerEvaluationStatus.Correct:
            return 'Correct answer!';
        case AnswerEvaluationStatus.PartiallyCorrect:
            return 'Partially correct answer.';
        case AnswerEvaluationStatus.NotAnswered:
            return 'No answer provided.';
        default:
            return 'Incorrect answer.';
    }
}

export function getFeedbackByPerformance(correctionPercentage: number): string {
    if (correctionPercentage > 80) {
        return 'Excellent work';
    } else if (correctionPercentage > 60) {
        return 'Strong effort';
    } else if (correctionPercentage > 40) {
        return 'Good try';
    } else if (correctionPercentage > 20) {
        return 'Needs improvement';
    } else {
        return 'Seek help';
    }
}


export function tryParseJson<T>(jsonString: string | string[]): T | null {
    try {
        return JSON.parse(JSON.stringify(jsonString)) as T;
    } catch {
        // If parsing fails, return null
        return null;
    }
}


export function getParticipantType(userId?: string, testLinkAnonymousUserId?: string): TestParticipantType {
    if (userId) {
        return TestParticipantType.RegisteredUser;
    } else if (testLinkAnonymousUserId) {
        return TestParticipantType.AnonymousUser;
    } else {
        throw new Error('Unable to determine participant type: both userId and testLinkAnonymousUserId are missing.');
    }
}

