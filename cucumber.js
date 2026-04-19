// {
//   "default": {
//     "requireModule": ["ts-node/register"],
//     "require": ["src/steps/**/*.ts"],
//     "paths": ["features/**/*.feature"],
//     "format": ["progress"]
//   }
// }
module.exports = {
  default: `
    --require-module ts-node/register
    --require src/steps/**/*.ts
    features/**/*.feature
    --format json:./reports/cucumber-report.json
  `
};