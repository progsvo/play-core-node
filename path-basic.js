const path = require("path");

console.log("Current file info:\n");
console.log(`__filename: ${__filename}`);
console.log(`__dirname: ${__dirname}`);

console.log("\n" + "-".repeat(50) + "\n");

//fake file path
const filePath = "/suvo/documents/report.pdf";

console.log("File path: ", filePath, "\n");
console.log("Directory:", path.dirname(filePath));
console.log("Base name:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));
console.log("File name:", path.basename(filePath, path.extname(filePath)));

console.log("\n" + "-".repeat(50) + "\n");

const parsed = path.parse(filePath);
console.log("Parsed path:", parsed);

console.log("fomated path:", path.format(parsed));
