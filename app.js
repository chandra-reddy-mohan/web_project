const express = require('express')
const app = express()

app.get('/',(req,res)=>{
    res.send('This is a Demo webpage for CI/CD Deployment ');
});

app.listen(3000, () => console.log('sever is running at 3000'));