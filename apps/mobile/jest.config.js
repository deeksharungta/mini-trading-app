const expo = require('jest-expo/jest-preset');

module.exports = {
  preset: 'jest-expo',
  testMatch: ['<rootDir>/tests/*.test.tsx'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  // Jest can't read the modern JavaScript in these packages until it is converted.
  transformIgnorePatterns: expo.transformIgnorePatterns.map((pattern) =>
    pattern.replace('(?!', '(?!react-redux|@reduxjs/toolkit|immer|'),
  ),
  setupFilesAfterEnv: ['<rootDir>/tests/setup.tsx'],
  // The app's own timers would keep Jest running after the last test.
  fakeTimers: { enableGlobally: true },
  resolver: 'react-native-reanimated/jest/resolver',
};
