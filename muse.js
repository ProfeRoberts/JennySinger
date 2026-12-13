"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
class BaseTestResult {
    name;
    duration;
    static DEFAULT_ENVIRONMENT = 'Staging';
    constructor(name, duration) {
        this.name = name;
        this.duration = duration;
    }
    formatDuration(inSeconds = false) {
        if (inSeconds) {
            return `${(this.duration / 1000).toFixed(1)}s`;
        }
        return `${this.duration}ms`;
    }
}
class PassedTest extends BaseTestResult {
    getSummary() {
        return `[PASS] ${this.name} (${this.formatDuration()})`;
    }
}
class FailedTest extends BaseTestResult {
    errorMessage;
    constructor(name, duration, errorMessage) {
        super(name, duration);
        this.errorMessage = errorMessage;
    }
    getSummary() {
        return `[FAIL] ${this.name} - Error: ${this.errorMessage}`;
    }
}
const results = [
    new PassedTest('Login test', 1200),
    new FailedTest('Search test', 8500, 'Element not found'),
    new PassedTest('Checkout test', 3200),
];
results.forEach(r => console.log(r.getSummary()));
//# sourceMappingURL=muse.js.map