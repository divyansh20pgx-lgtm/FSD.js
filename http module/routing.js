import http from "http"
import fs from 'fs'
const data= fs.readFileSync("index.html")
const server = http.createServer((req,res)=>{
    console.log("Hello World")
    // console.log(req.url)
    // res.end("Hello from the server");
    if (req.url ==="/")
    {
        res.end("Hello from Home Page");
    }
    else if (req.url==="/about"){
        res.end("About Page")
    }
    
})
server.listen(3000,"127.0.0.1",()=>{
    console.log("server is runnning on http://127.0.0.1/3000/")
})
// two types of routing 
// 1-file based routing 
// 2-rseource based routing
