# IT3040 - ITPM Semester 1 - Assignment 1
## Option 2: Thanglish to Tamil Automation

This project contains the Playwright automation scripts for testing the Thanglish to Tamil converter at [https://tamil.changathi.com/](https://tamil.changathi.com/).

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation
1. Clone the repository or extract the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Running the Tests
To execute the automated test suite, run:
```bash
npx playwright test
```
To view the report:
```bash
npx playwright show-report
```

### Generating the Test Case Excel File
A helper script is included to generate the `IT3040_Assignment_1_Test_Cases.xlsx` file populated with the identified test scenarios.
```bash
node generate_excel.js
```

### Project Structure
- `tests/thanglish_to_tamil.spec.ts`: The main automation script.
- `test_cases.json`: The source of truth for all test scenarios (Positive, Negative, UI).
- `generate_excel.js`: Script to export test cases to Excel.
- `playwright.config.ts`: Playwright configuration.
