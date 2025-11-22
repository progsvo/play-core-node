const fs = require("fs");

fs.writeFileSync("./output/temp.txt", "this is a temp file");
console.log("file created");

if (fs.existsSync("./output/temp.txt")) {
  fs.unlinkSync("./output/temp.txt");
  console.log("file deleted");
} else {
  console.log("file does not exist");
}

try {
  fs.unlinkSync("./output/temp.txt");
} catch (error) {
  console.error(error);
}

fs.writeFile("./output/temp2.txt", "another temp file", (error) => {
  if (error) {
    console.error(error);
  } else {
    console.log("another temp file created successfully");
    fs.unlink("./output/temp2.txt", (error) => {
      if (error) {
        console.error(error);
      } else {
        console.log("another temp file deleted successfully");
      }
    });
  }
});
