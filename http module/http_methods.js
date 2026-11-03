import http from 'http'
import fs from 'fs'
const http = require ('http')
const server = http.createServer((req,res)=>{
    console.log("server is created")
//   res.setheader('Content-Type','text/plain');
res.writeHead(200,{'Content-Type': 'text/plain'})
    res.end("Hello from Home Page");
    if (res.url === "/config"){
        let data = j;
        json.parsen
    }
    // fs.readFile("data.text", "utf-8",(err,data)=>{
    //     if(err){
    //         console.log(err);
    //         return;

   }
    console.log(data)
} 
  



    })
server.listen(3000,"127.0.0.1",()=>{
    console.log("server is runnning on http://127.0.0.1/3000/")
})



