import http from'http'
const server = http.createServer((req,res)=>{
console.log("Hello World")
const order= {
    orderId: 10987,
    des:"Delhi",
    source:"Ghaziabad",
    username:"Divyansh"

};
const data=fstat.readFileSync("index.html");
console.log('${data}');
res.writeHead(200, {
    "Content-Type":"Text/html",
    "custom-header":"Hello ECE"
    })
    res.end(JSON.stringify(order))
})

server.listen(9000,"127.0.0.1", () => {
    console.log("Server is running on port 9000")
})
res.writeHead(200,{
    "Content-Type":"application/json"
})
res.statusCode=200
res.end("Welcome from server")
server.listen(3000,"127.0.0.1",()=>{
    console.log("Server is running...");

})







