module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/test/**/*.test.js'],
  collectCoverageFrom: ['authentication.js', 'client.js', 'triggers/**/*.js', 'creates/**/*.js', 'searches/**/*.js'],
};
