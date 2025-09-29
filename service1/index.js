const express=require('express');
const app=express();
const p=4000;
const axios = require('axios');
app.get("/receivedat", (req,res)=>{
    axios.get('http://localhost:3000/sendData')
        .then(response => {
            res.send(`Received: ${response.data}`);
        })
        .catch(error => {
            res.status(500).send('Error fetching data from service1');
        });
})

app.listen(p,()=>{
    console.log(`Service1 is running on port ${p}`);
});