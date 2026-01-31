Playwright Automation Project

This repository contains an automated testing project built using Playwright with Node.js.
It includes browser-based tests, GitHub Actions CI workflow, and generated test reports.

The tests appear to focus on Singlish → Sinhala text validation and UI verification across:

Chromium

Firefox

WebKit

📁 Project Structure
playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml     # CI pipeline
├── tests/
│   └── example.spec.js        # Test cases
├── playwright-report/         # HTML reports
├── test-results/              # Raw test outputs
├── playwright.config.js       # Playwright configuration
├── package.json
├── package-lock.json
└── .gitignore

## Getting Started
✅ Prerequisites

Make sure you have:

Node.js (v18 or later recommended)

npm (comes with Node)

Check versions:

node -v
npm -v

## Install Dependencies

From inside the project folder:

npm install

## Run Tests

Run all tests:

npx playwright test


Run in headed mode:

npx playwright test --headed


Run a specific test:

npx playwright test tests/example.spec.js

## View Test Report

After running tests, open the HTML report:

npx playwright show-report


This will open the report from the playwright-report/ folder in your browser.

## Continuous Integration (CI)

This project includes a GitHub Actions workflow:

## .github/workflows/playwright.yml

It automatically:

Installs dependencies

Runs Playwright tests

Uploads reports/artifacts

Whenever code is pushed or a pull request is created, tests will run in the cloud.

## Configuration

Main config file:

playwright.config.js


You can change:

Browsers

Timeouts

Reporters

Base URL

Test directory

## Technologies Used

Playwright

Node.js

JavaScript

GitHub Actions

## Notes

node_modules/ is already included in this zip but normally should not be committed to GitHub.

Test result folders under test-results/ are auto-generated.

Reports in playwright-report/ are regenerated after each run.

## Author

Created by Sasanka Pathirana
IT23577060
