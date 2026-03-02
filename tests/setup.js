// Jest 测试环境设置

// 模拟 Chrome Extension API
global.chrome = {
  runtime: {
    sendMessage: jest.fn(),
    onMessage: {
      addListener: jest.fn(),
      removeListener: jest.fn()
    }
  },
  tabs: {
    query: jest.fn(),
    sendMessage: jest.fn()
  }
};

// 模拟 DOM 环境
global.document = {
  querySelector: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn()
};

global.window = {
  addEventListener: jest.fn(),
  removeEventListener: jest.fn()
};

// 清除模拟函数
beforeEach(() => {
  jest.clearAllMocks();
});
