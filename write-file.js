const fs = require("fs");

const content1 = "Hello, this is the first content";

try {
  fs.writeFileSync("./output/test-sync.txt", content1);
  console.log("File written successfully");
} catch (error) {
  console.error(error);
}

const content2 = "Hello, this is the second content";

fs.writeFile("./output/test-ayncs.txt", content2, (error) => {
  if (error) {
    console.error(error);
  } else {
    console.log("File written successfully");
  }
});
