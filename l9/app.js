const http = require('http');
const fs = require('fs');
const server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'});
    const filepath = __dirname + '/index.html';
    console.log(filepath);
    const htmlContent = fs.readFileSync(filepath,'utf-8');
    res.end(htmlContent);
})

server.listen(3000,()=>{
    console.log('server is running at http://localhost:3000');
})



       