const express = require('express');
const mongoose = require ('mongoose');
const User = require('./model/user.model');
const app = express();
app.use(express.json());
const PORT = 3030;

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("congrats!! , connected to DB");
}).catch((err)=>{
    console.log(err)
});

app.get('/',(req,res)=>{
    res.send("Hello Everyone!")
});

app.post("/api/v1/users",async(req,res)=>{

    try {
        const {name,email,password} = req.body;
        console.log(req.body,name,email,password)
        if (!name || !email || !password) {
        return res.status(400).json({ 
         error: "Missing required fields: name, email, and password are required." 
    });
    }
    let newUser = await User.create({name,email,password});

    res.status(201).json({
    message: "User successfully created!",
    user: newUser
  });


    }catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error"});
    }

})

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})