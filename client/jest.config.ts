import type { Config } from 'jest'
const config: Config = { preset: 'ts-jest', testEnvironment: 'jsdom', setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'], moduleFileExtensions: ['ts','tsx','js'], moduleNameMapper: { '\\.(css)$': '<rootDir>/src/test/styleMock.js' }, testMatch: ['<rootDir>/src/**/*.test.ts', '<rootDir>/src/**/*.test.tsx'], transform: { '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.jest.json' }] } }
export default config
