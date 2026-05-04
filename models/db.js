const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/PROJECT").then(()=>{
    console.log("DB is connected");
}).catch(()=>{
    console.log("falid connection");
})