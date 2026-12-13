/*
const testLog = 'FAIL FAIL ERROR FAIL ERROR FAIL PASS TIMEOUT ERROR PASS FAIL';

const gen = (log) =>{
    const myArray = log.split(" ");
    console.log(myArray.length);
    let varpass = 0;
    let varfail = 0;
    let varerror = 0;
    let vartimeout = 0;
    for(let i = 0; i < myArray.length; i++){
        console.log(myArray[i]);
        if(myArray[i] === 'PASS'){
            varpass = ++varpass;
        }
        else if(myArray[i] == "FAIL"){
            varfail = ++varfail;
        }
        else if(myArray[i] == "ERROR"){
            varerror = ++varerror;
        }
        else if(myArray[i] == "TIMEOUT"){
            vartimeout = ++vartimeout;
        }
    }
    let newObj = {
        PASS: varpass,
        FAIL: varfail,
        ERROR: varerror,
        TIMEOUT: vartimeout
    };
    console.log(newObj);
    const sortedObj = Object.fromEntries(
        Object.entries(newObj).sort((a, b) => b[1] - a[1])
    );

    console.log(sortedObj);
}

gen(testLog);



const testResults = [
  { name: 'Login test',         duration: 1200, status: 'passed' },
  { name: 'Search test',        duration: 8500, status: 'failed' },
  { name: 'Checkout test',      duration: 3200, status: 'passed' },
  { name: 'Registration test',  duration: 15000, status: 'failed' },
  { name: 'Profile update',     duration: 950,  status: 'passed' },
  { name: 'Password reset',     duration: 7200, status: 'skipped' },
  { name: 'Cart validation',    duration: 4300, status: 'passed' },
  { name: 'Payment flow',       duration: 12000, status: 'failed' },
  { name: 'Logout test',        duration: 600,  status: 'passed' },
  { name: 'Session timeout',    duration: 9800, status: 'passed' },
];

const groupedResults = testResults.reduce((acc, test) => {
    if (!acc[test.status]) {
        acc[test.status] = [];
    }

    acc[test.status].push(test.name);

    return acc;
}, {});

console.log(groupedResults);

const failed = testResults.filter((test) => test.status == 'failed');
console.log(failed);

const longer = testResults.filter((test) => test.duration > 5000);
console.log(longer);

const jules = testResults.map((test) => ({...test, speed: test.duration < 5000 ? "fast" : "slow"}));

console.log(jules);

const average = testResults.reduce((acc, curr) => acc + curr.duration, 0)/testResults.length;

console.log(average);

const passRate = testResults.reduce((acc, curr) => {
    if(curr.status == 'passed'){
        acc = acc + 1;
    }
    return acc;
}, 0)*(100/testResults.length);

console.log(passRate);

const unique = [...new Set(testResults.map((test) => test.status))];
console.log(unique);


const defaultConfig = {
  baseUrl: 'http://localhost:3000',
  timeout: 30000,
  retries: 3,
  headless: false,
  screenshotOnFailure: true,
  browser: 'chromium'
};

const ciConfig = {
  baseUrl: 'https://staging.example.com',
  timeout: 15000,
  retries: 1,
  headless: true
};

const merged = {...ciConfig, ...defaultConfig};
console.log(merged);


console.log("200" == 200);   //true
console.log("200" === 200);   //False
console.log(null == undefined);   //true
console.log(null === undefined);   //false
console.log(0 == false);   //true
console.log(0 === false);   //false
console.log("" == false);   //true
console.log("" === false);   //false
console.log(NaN == NaN);   //false
console.log(NaN === NaN);   //false


console.log(typeof 42);   // number
console.log(typeof "hello");   //string
console.log(typeof true);   //boolean
console.log(typeof undefined);   //undefined
console.log(typeof null);   //object
console.log(typeof [1, 2, 3]);   //object
console.log(typeof { name: "Alice" });   //object
console.log(typeof function() {});   //function


let a = 1; 
let b = a++; // returns the original value first, then increments
let c = --a; //decreases the original value, then returns the new value
console.log(a);
console.log(b);
console.log(c);
// a = 1; b = 1; c = 1

const getTestVerdict = (statusCode) => {
    switch(statusCode){
        case 0:
            return "NOT RUN";
        case 1:
            return "PASSED";
        case 2:
            return "FAILED";
        case 3:
            return "SKIPPED";
        case 4:
            return "BLOCKED";
        default:
            return "UNKNOWN STATUS";
    }
};

const isCritical = (statusCode) =>{ return (getTestVerdict(statusCode) == "FAILED") || (getTestVerdict(statusCode) == "BLOCKED")  ? true : false };

const formatVerdict = (statusCode) =>{return `Status Code ${statusCode}: ${getTestVerdict(statusCode)} ${isCritical(statusCode) ? " [Critical]" : ""}`};

console.log(getTestVerdict(0));
console.log(getTestVerdict(1));
console.log(getTestVerdict(2));
console.log(getTestVerdict(3));
console.log(getTestVerdict(4));
console.log(getTestVerdict(5));
console.log(getTestVerdict(6));

console.log(isCritical(0));
console.log(isCritical(1));
console.log(isCritical(2));
console.log(isCritical(3));
console.log(isCritical(4));
console.log(isCritical(5));

console.log(formatVerdict(0));
console.log(formatVerdict(1));
console.log(formatVerdict(2));
console.log(formatVerdict(3));
console.log(formatVerdict(4));
console.log(formatVerdict(5));


const apiResponse = {
  status: 200,
  headers: {
    contentType: 'application/json',
    requestId: 'req-abc-123'
  },
  data: {
    pet: {
      id: 42,
      name: 'Rex',
      category: { id: 1, name: 'Dogs' },
      tags: ['friendly', 'trained', 'vaccinated'],
      status: 'available'
    },
    metadata: {
      timestamp: 1700000000,
      serverVersion: '2.1.0'
    }
  }
};

const {status: johnny, data:{pet, metadata}} = apiResponse

const {data:{pet:{name}}, data:{pet:{category:{name:catname}}}, data:{pet:{tags:[firsttag]}}} = apiResponse

console.log(johnny, pet, metadata);
console.log(name, catname, firsttag);

const logTestResult = ({status, data:{pet: {name, status: petStatus}}}) => {
    console.log(`API returned ${status}: Pet ${name} is ${petStatus}`);
};

logTestResult(apiResponse);

const runDurations = [1200, 1500, 1350, 1800, 1600];

const [latest, previous, ...historical] = runDurations;

console.log(latest);     // 1200
console.log(previous);   // 1500
console.log(historical); // [1350, 1800, 1600]


async function fetchTestData() {
    const randomDecimal = Math.random();
    if(randomDecimal < 0.5){
        throw new Error("Connection timeout: API did not respond within 5000ms")
    }
    else{
        return { testId: 'TC-001', status: 'passed', duration: 1200 }
    }
}

//console.log(fetchTestData());

async function runDataFetch(){
    try {
        const result = await fetchTestData();
        console.log('Fetch successful', result);
    }
    catch(error){
        console.log('Error message', error.message);
        console.log('Stack', error.stack);
    }
    finally{
        console.log('Fetch attempt completed');
    }
}

//runDataFetch();
//runDataFetch();
//runDataFetch();
//runDataFetch();
//runDataFetch();


function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve,ms));
}

async function startProcess(){
    console.log("Starting ...");

    await delay(2000);

    console.log("Ready");
}
//startProcess();


async function retry(fn, maxAttempts, delayMs){
    let lastError;
    for(let i=0; i<maxAttempts; i++){
        console.log(`Attempt ${i + 1} of ${maxAttempts} ...`);
        try {
            const result = await fn();
            console.log('Fetch successful', result);
            return result;
        }
        catch(error){
            lastError = error;
            console.log("Error message: ", error.message);
            if(i < maxAttempts - 1){
                await delay(delayMs);
            }
        }
    }
}

// Usage with fetchTestData from 3.1:
const result = await retry(fetchTestData, 5, 1000);
// Tries up to 5 times, waiting 1 second between attempt


function createIdGenerator(prefix){
    let counter = 0;

    return {
        next(){
            counter++;
            //return `${prefix}-${String(counter).padStart(3, '0')}`;

            if(counter < 10){
                return `${prefix}-00${counter}`;
            }
            else if(counter >= 10 && counter < 100){
                return `${prefix}-0${counter}`;
            }
            else{
                return `${prefix}-${counter}`;
            }
        },
        reset(){
            counter = 0;
        }
    };
}

const testId = createIdGenerator('TC');
const screenshotId = createIdGenerator('SCR');

console.log(testId.next()); // "TC-001"
console.log(screenshotId.next()); // "SCR-001"
console.log(screenshotId.next()); // "SCR-002"
console.log(testId.next()); // "TC-002"
console.log(testId.next()); // "TC-003"
testId.reset();
console.log(testId.next()); 
console.log(testId.next());

console.log(screenshotId.next()); // "SCR-003"
console.log(screenshotId.next()); // "SCR-004"

console.log(testId.counter); //undefined

*/

/////////////  DIFFERENCE between interface and object: 
// An interface defines behaviour / capability with zero state or constructor).

class TestCase {
    static totalTests = 0;

    constructor(name, description) {
        this.name = name;
        this.description = description;
        this.status = 'Not Run';

        TestCase.totalTests++;
    }

    // Regular method
    getDetails() {
        return `
            Test: ${this.name}
            Description: ${this.description}
            Status: ${this.status}
        `;
    }

    // Static method
    static getTotalTests() {
        return TestCase.totalTests;
    }
}

class AutomatedTest extends TestCase {
    constructor(name, description, browser, executionTime) {
        super(name, description);

        this.browser = browser;
        this.executionTime = executionTime;
    }

    // Regular method
    execute() {
        this.status = 'Passed';
        return this.status;
    }

    // Simulated method overloading using an optional parameter
    getExecutionTime(inSeconds = false) {
        if (inSeconds) {
            return `${(this.executionTime / 1000).toFixed(1)}s`;
        }

        return `${this.executionTime}ms`;
    }

    // Method overriding
    getDetails() {
        return `
            ${super.getDetails()}
            Browser: ${this.browser}
            Execution Time: ${this.getExecutionTime(true)}
        `;
    }
}

class TestSuite {
    constructor(tests = []) {
        this.tests = [...tests];
    }

    addTest(newTest) {
        this.tests = [...this.tests, newTest];
    }

    getTests() {
        return [...this.tests];
    }

    generateReport() {
        this.tests.forEach(test => {
            console.log(test.getDetails());
        });
    }

    getPassedTests() {
        return this.tests.filter(test => test.status === 'Passed').length;
    }
}

// Creating instances
const loginTest = new AutomatedTest(
    'Login Test',
    'Verify successful login',
    'Chromium',
    1200
);

const checkoutTest = new AutomatedTest(
    'Checkout Test',
    'Verify successful checkout',
    'Firefox',
    800
);

// Executing one test
loginTest.execute();

// Creating a test suite
const tests = [loginTest];
const suite = new TestSuite(tests);

// Adding another test
suite.addTest(checkoutTest);

// Generating report
console.log('========== TEST REPORT ==========');

suite.generateReport();

console.log(`Total Tests: ${TestCase.getTotalTests()}`);
console.log(`Passed Tests: ${suite.getPassedTests()}`);

console.log('=================================');

// Checking execution time
console.log(loginTest.getExecutionTime());      // 1200ms
console.log(loginTest.getExecutionTime(true));  // 1.2s

// Checking spread operator
const copiedTests = [...suite.getTests()];
console.log(copiedTests);