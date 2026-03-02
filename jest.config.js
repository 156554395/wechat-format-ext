module.exports = {
  // 测试环境
  testEnvironment: 'jsdom',

  // 测试文件匹配
  testMatch: [
    '**/tests/**/*.test.js'
  ],

  // 覆盖率配置
  collectCoverageFrom: [
    '*.js',
    '!node_modules/**',
    '!coverage/**',
    '!tests/**'
  ],

  coverageDirectory: 'coverage',

  // 覆盖率阈值
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },

  // 模块路径别名（可选）
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1'
  },

  // 测试超时时间（毫秒）
  testTimeout: 10000,

  // 详细输出
  verbose: true,

  // 覆盖率报告格式
  coverageReporters: [
    'text',
    'text-summary',
    'html',
    'lcov'
  ],

  // 忽略的目录
  testPathIgnorePatterns: [
    '/node_modules/',
    '/coverage/'
  ],

  // 全局设置
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],

  // 转换配置
  transform: {}
};
