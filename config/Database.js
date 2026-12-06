const  mongoose= require("mongoose");
require("dotenv").config();


exports.connect=()=>{

    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>console.log("dbconnected successfully") )

    .catch((error)=>{
        console.log("db connection failed");
         console.error(error);
         process.exit(1);
                 
    })
};