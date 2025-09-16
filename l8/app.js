const http = require('http');

const server = http.createServer((req,res)=>{
    // if(req.url ==='/'){
    //    res.writeHead(200,{'Content-Type':'text/plain'});
    //    res.end('Hello World\n');
    // }
    // else if(req.url ==='/api/courses'){
    //        const user={
    //         name:"Amar",
    //         age:24,
    //         email:"amam@gmail.com"
    //        }
    //        const data=JSON.stringify(user);
    //        console.log(JSON.parse(data));
    //        res.writeHead(200,{'Content-Type':'application/json'});
    //        res.end((data));
    // }
    // else if(req.url ==='/login')
    // {
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('Login Successful\n');
    //     console.log('Login Successful');
    // }
    // else if(req.url ==='/register')
    // {
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('Register Successful\n');
    //     console.log('Register Successful');
    // }
    // else{
    //     res.writeHead(404,{'Content-Type':'text/html'});
    //     res.end('<h1>Page not found</h1>\n');
    // }

    //Handling a form Data or Post Method
    //GET,POST,PUT,DELETE,PATCH

    if(req.url ==='/submit' && req.method ==='POST'){
        let body="";
        req.on('data',(chunk)=>{
            body+=chunk.toString();
        });
        
        //End event is fired when all the data is received
        req.on('end',()=>{
            console.log(JSON.parse(body));
            res.writeHead(200,{'Content-Type':'application/json'});
            res.end(JSON.stringify({success:true,message:"Data received successfully"}));
        });
    }
    else{
         res.writeHead(400,{'Content-Type':'application/json'});
            res.end(JSON.stringify({success:false,message:"not found "}));
        
    }
    
});

server.listen(3000,()=>{
    console.log('Listening on port 3000...');
})