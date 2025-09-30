/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],
};
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  reporters: [
    "default", // keep the default console output
    [
      "jest-html-reporter",
      {
        pageTitle: "Test Report",
        outputPath: "./reports/test-report.html",
        includeFailureMsg: true,
        includeConsoleLog: true, // optional, if you want console.log in the report
      },
    ],
    [
      "jest-junit",
      {
        outputDirectory: "./reports/junit",
        outputName: "junit.xml",
      },
    ],
  ],
  collectCoverageFrom: ["src/**/*.ts"],
  coverageDirectory: "./reports/coverage",
};