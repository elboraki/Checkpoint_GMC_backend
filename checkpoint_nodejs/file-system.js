// Task 3: Use the file system module
const fs = require("fs");

// First: create a file named "welcome.txt" containing "Hello Node"
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) {
    console.error("Error writing file:", err);
    return;
  }
  console.log("welcome.txt was created successfully.");
});

// Second: read and console.log data from welcome.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("Content of welcome.txt:", data);
});
