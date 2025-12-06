const express= require('express'); //import the express library
const {add , subtract, multiply, divide} = require('./sum');
const app = express(); //Create an express application
const port = 3000; //Define the port number
//   Middleware
 app.use (express.json());   
//   Middleware

app.get('/', (_req, res) => {
    res.send(`Welcome to the CUTEN Home Page!`);
});

 app.get(`/add`,(req,res) => {
 const{a,b} = req.body;
 const z = add(a,b);
 res.json (`The sum of ${a} and ${b} is ${z}`);
 });

 app.get(`/subtract`,(req,res) => {
 const{a,b} = req.body;
 const difference = subtract(a,b);
 res.json (`The difference between ${a} and ${b} is ${difference}`);
 });

  app.get(`/multiply`,(req,res) => {
 const{a,b} = req.body;
 const product = multiply(a,b);
 res.json (`The product of ${a} and ${b} is ${product}`);
 });

  app.get(`/divide`,(req,res) => {
 const{a,b} = req.body;
 const quotient = divide(a,b);
 res.json (`The quotient between ${a} and ${b} is ${quotient}`);
 });

app.post('/post', (req, res) => {
    res.send(`POST request received!`);
});

app.put('/put', (req, res) => {
    res.send(`PUT request received!`); 
});

app.patch('/patch', (req, res) => {
    res.send(`PATCH request received!`);
});

app.delete('/delete', (req, res) => {
    res.send(`DELETE request received!`);
});

app.listen(port, () => {
console.log(`Server is running on http://localhost:${port}`);
}); //start the server and listen on the specified port
