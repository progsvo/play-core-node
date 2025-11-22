const args = process.argv;

//process.arg[0] = node path
//process.arg[1] = file path
//process.arg[2] = first argument

const name = args[2] || "guest";
const time = new Date().getHours();

let greeting;

if (time < 12) {
  greeting = "Good morning";
} else if (time < 18) {
  greeting = "Good afternoon";
} else {
  greeting = "Good evening";
}

console.log(`${greeting}, ${name}!`);
