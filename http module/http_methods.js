const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Server is created");

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Home Page");
  } else if (req.url === "/config") {
    const configData = { appName: "FSD Server", port: 3000 };
    console.log(configData);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(configData));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Page Not Found");
  }
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Server is running on http://127.0.0.1:3000/");
});



