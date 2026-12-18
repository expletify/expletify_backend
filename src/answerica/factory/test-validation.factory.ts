import { QuestionType } from '@utils';
import { IValidator } from 'answerica/types/evaluation.interface';
import {
  FillInTheBlankValidator,
  MultipleChoiceValidator,
  SingleChoiceValidator,
  TrueFalseValidator,
} from 'answerica/validators';

export class ValidatorFactory {
  static createValidator(questionType: QuestionType): IValidator {
    switch (questionType) {
      case QuestionType.SingleChoice:
        return new SingleChoiceValidator();
      case QuestionType.MultipleChoice:
        return new MultipleChoiceValidator();
      case QuestionType.FillInTheBlanks:
        return new FillInTheBlankValidator();
      case QuestionType.TrueFalse:
        return new TrueFalseValidator();
      default:
        throw new Error(`Unknown question type: ${questionType}`);
    }
  }
}
