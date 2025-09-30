// const { format } = require("path");

module.exports = {
  default: {
    requireModule: ["ts-node/register", "tsconfig-paths/register"],
    require: ["tests/steps/**/*.ts"], // step definitions
    format: ["progress"],
    paths: ["tests/features/etl.feature"] // feature file
  },
};



// module.exports = {
//           default: {
//                     requireModule: ["ts-node/register"],
//                     require: ["feature/**/*.ts"],
//                     publishQuiet: true
//           }
// };