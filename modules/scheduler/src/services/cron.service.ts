export class CronService {
  static isValidCron(expression: string): boolean {
    const parts = expression.trim().split(/\s+/);
    return parts.length === 5 || parts.length === 6;
  }
}
