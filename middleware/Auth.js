    const jwt = require("jsonwebtoken");
    require("dotenv").config();
    const User= require("../model/User");


    exports.auth= async(req,res,next)=>{
        try{
          const token = req.cookies.token|| req.body.token|| req.header("Authorization").replace("Bearer ","");

          if (!token)
            return res.status(401).json({
                success:false,
                message:"token is missing"


            });


            // verifing the token 

            try{

                const decode = jwt.verify(token,process.env.JWT_SECRET);
                console.log(decode);
                req.user= decode;

            }
            catch(error){
                return res.status(500).json({
                    success:false,
                    message:'token is invalid'
                });

            }
           next(); 
          }
        
        catch(error){
             return res.status(500).json({
                    success:false,
                    message:'token not verified'
                });
        }
    }




    exports.isStudent= async(req,res,next)=>{
        try{
            if(req.User.accountype!=="Student"){
                 return res.status(401).json({
                    success:false,
                    message:'this is a protected route '
                });
            }
            next();
        }
        catch(error){
              return res.status(500).json({
                    success:false,
                    message:'student is not vefied or registered'
                });

        }
    }


     exports.isInstructor= async(req,res,next)=>{
        try{
            if(req.User.accountype!=="Instructor"){
                 return res.status(401).json({
                    success:false,
                    message:'this is a protected route '
                });
            }
            next();
        }
        catch(error){
              return res.status(500).json({
                    success:false,
                    message:'Instructor is not vefied or registered'
                });

        }
    }




     exports.isAdmin= async(req,res,next)=>{
        try{
            if(req.User.accountype!=="Admin"){
                 return res.status(401).json({
                    success:false,
                    message:'this is a protected route '
                });
            }
            next();
        }
        catch(error){
              return res.status(500).json({
                    success:false,
                    message:'Admin is not vefied or registered'
                });

        }
    }