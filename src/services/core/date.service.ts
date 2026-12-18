// services/DateService.ts
import moment from 'moment';
import { singleton } from 'tsyringe';

@singleton()
class DateService {
  private currentDate: moment.Moment;

  constructor() {
    this.currentDate = moment();
  }

  get utcdatenow(): string {
    return moment.utc().format('YYYY-MM-DD');
  }

  get utctime(): string {
    return moment.utc().format('HH:mm:ss');
  }

  get utcnow(): string {
    return this.currentDate.utc().format('YYYY-MM-DDTHH:mm:ss[Z]');
  }

  addDaysToDate(dateString: string, days: number): string | null {
    const date = moment(dateString, 'YYYY-MM-DD').add(days, 'days');
    return date.isValid() ? date.format('YYYY-MM-DD') : null;
  }

  convertDateTimeToUTC(dateTimeString: string, inputFormat: string): string | null {
    const parsedDateTime = moment(dateTimeString, inputFormat, true);

    if (!parsedDateTime.isValid()) {
      return null;
    }

    return parsedDateTime.utc().format();
  }
}

export { DateService };
