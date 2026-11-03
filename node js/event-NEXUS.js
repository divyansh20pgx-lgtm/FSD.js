// import fs from "fs";

// setTimeout(() => {
//     console.log("SetTimeOut");
// }, 1000);

// fs.readFile("intro.txt", () => {
//     console.log("File reading complete");
// });
// setInterval(()=>{
//     console.log("set interval after 5 ms")
// }, 500);
fs.readFile("intro.txt", "utf8",(err,data) => {
     console.log("File reading complete");
 setTimeout(()=>{
 console.log("message");
 },2000);
 setImmediate(()=>{
 console.log("SetImmediate");
 },0);
});