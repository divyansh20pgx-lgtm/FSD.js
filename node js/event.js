import fs from "fs";

setTimeout(() => {
    console.log("SetTimeOut");
}, 1000);

fs.readFile("intro.txt", () => {
    console.log("File reading complete");
});
setInterval(()=>{
    console.log("set interval after 5 ms")
}, 500);