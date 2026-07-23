//we wii not use this code anymore now
// //connecting/creating to the server
// const http = require("http");

// let Tasks = [
//     {id:1, name: "Install Node js", priority:"high", completed:"false"}
// ]


// const server = http.createServer((req,res) =>{
//     res.setHeader('Content-Type','text/html');
//     if (req.method === 'GET' && req.url === '/'){
    
//         res.end("The server is running and api is fetched successfully, Bik")
//     }

//     if (req.method === 'GET' && req.url === '/'){
//         res.end(JSON.stringify(Tasks))
//     }

//     if (req.method === 'POST' && req.url === '/task'){
//         res.end(JSON.stringify(Tasks))
//     }

// });
// server.listen(5000, () => {
//     console.log("Server running at http://localhost:5000/");
// });

