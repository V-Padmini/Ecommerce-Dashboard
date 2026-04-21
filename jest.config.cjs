// const { createDefaultPreset } = require("ts-jest");

// const tsJestTransformCfg = createDefaultPreset().transform;

// /** @type {import("jest").Config} */
// module.exports = {
//   testEnvironment: "node",
//   transform: {
//     ...tsJestTransformCfg,
//   },
// };

// module.exports = {
//   preset: "ts-jest",
//   testEnvironment: "node",

//   globals: {
//     "ts-jest": {
//       tsconfig: "tsconfig.test.json"
//     }
//   }
// };

/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",

  transform: {
    "^.+\\.ts$": [
      "ts-jest",
      {
        tsconfig: "tsconfig.test.json"
      }
    ]
  },

  moduleFileExtensions: ["ts", "js", "json"],

  collectCoverage: true, // 👈 add this

  coverageDirectory: "coverage", // optional but good practice

  coverageReporters: ["html", "text", "lcov"] // optional
};