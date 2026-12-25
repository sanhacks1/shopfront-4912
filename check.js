const fs = require("fs");
const path = require("path");

const folder = path.join(path.dirname(require.resolve("backoffice/package.json")), ".");

module.exports = function checkLayout() {
  if (fs.readdirSync(folder).join() !== "index.js") throw new Error("layout changed");
};
