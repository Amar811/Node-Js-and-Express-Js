const fs = require('fs');
// fs.readFile("input.txt",'utf-8',(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// });


// const data = fs.readFileSync("input.txt",'utf-8');
// console.log(data);
  

// ! Writing file

// fs.writeFile("input.txt","hello bhai yaaad se paise de dena muze.",(err)=>{
//     if(err) throw err;
//     // console.log("file written successfully.");
// });

fs.writeFileSync("input.txt","hello bhai yaaad se paise de dena muze.");

fs.appendFile("input.txt","\n developer.",(err)=>{
    if(err) throw err;
    // console.log("file written successfully.");
});

//! Removing text 

// fs.unlink("input.txt",(err)=>{
//     if(err) throw err;
//     console.log("file deleted successfully.");
// });




//! recommeded  for big files

// const readStream=fs.createReadStream("input.txt","utf-8");
// readStream.on("data",(chunk)=>{
//     console.log(chunk);
// });

// readStream.on("end",()=>{
//     console.log("file reading completed.");
// })



// const writeStream=fs.createWriteStream("input.txt");
// writeStream.write("Welcome to learning .");
// writeStream.end();



//! Pipe one file to another files trasfer data 

const  readStream=fs.createReadStream("input.txt","utf-8");
const writeStream=fs.createWriteStream("output.txt");

readStream.pipe(writeStream);