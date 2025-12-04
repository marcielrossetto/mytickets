import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleDirectories: ["node_modules", "src"],
  transform: {
    ".+\\.ts$": ["ts-jest", {
      isolatedModules: true,
      diagnostics: false, // <--- Isso ignora os erros TS7006 e TS7053
    }],
  },
  testMatch: ["<rootDir>/tests/**/*.(test|spec).ts"],
  // setupFiles: ["<rootDir>/tests/setup-envs.ts"], // Mantenha comentado se o arquivo não existir
  moduleNameMapper: {
    "@/(.*)": "<rootDir>/src/$1",
  },
  restoreMocks: true,
  collectCoverageFrom: ["<rootDir>/src/**/*.{ts,js}", "!<rootDir>/src/server.ts"],
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};

export default config;