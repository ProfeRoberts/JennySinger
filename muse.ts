interface IReportable {
    getSummary(): string;
};

abstract class BaseTestResult implements IReportable {

    static DEFAULT_ENVIRONMENT = 'Staging';

    constructor(
        public name: string,
        public duration: number
    ) {}

    formatDuration(inSeconds: boolean = false): string {
        if (inSeconds) {
            return `${(this.duration / 1000).toFixed(1)}s`;
        }

        return `${this.duration}ms`;
    }

    abstract getSummary(): string;
}

class PassedTest extends BaseTestResult{
    getSummary(): string {
        return `[PASS] ${this.name} (${this.formatDuration()})`;
    }
}

class FailedTest extends BaseTestResult{
    constructor(
        name: string,
        duration: number,
        public errorMessage: string
    ) {
        super(name, duration);
    }

    getSummary(): string {
        return `[FAIL] ${this.name} - Error: ${this.errorMessage}`;
    }

}

const results: IReportable[] = [

  new PassedTest('Login test', 1200),
  new FailedTest('Search test', 8500, 'Element not found'),

  new PassedTest('Checkout test', 3200),
];

results.forEach(r => console.log(r.getSummary()));