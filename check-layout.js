const fs = require("fs");
const path = require("path");

const root = path.dirname(require.resolve("backoffice/package.json"));

module.exports = function checkLayout() {
  if (fs.readdirSync(root).join() !== "README.md,package.json") throw new Error("layout changed");
};
