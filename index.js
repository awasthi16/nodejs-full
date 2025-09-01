Create a new file index.js

Require the http module

Define the port

Create the server using createServer function and pass a request handling function.

Add the listen() method and pass the port and a callback function as arguments

Run the server using node index.js command



const http = require("http")
const port=8000

const server = http.createserver(function(req,rep)=>{
return rep.end("hello world")
})

server.listen(port, function(){
console.log("server is running on port",port)
})
