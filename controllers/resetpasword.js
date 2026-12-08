const User= require("../model/User");
const mailsender= require("../util/mailsender");
const bcrypt=require("bcrypt");


exports.resetpasswordtoken=async(req,res)=>{

    try{


       const email = req.body.email;
       const user=await user.findOne({email:email});

       if(!user){
        return res.status(401).json({
            success:false,
            message:"email id is not registered"
        })
       }

       const token=crypto.randomUUID();

       const updatedDetails= await User.findOneAndUpdate({ email:email},{
        token:token,
        resetpasswordexpire:Date.now()+5*60*1000
       },{new:true})


       const url =`http://localhost:3000/update-password/${token}`
       await mailsender(email,'password reset link', `password reset link:${url}`);
         return res.status(200).json({
            success:true,
            message:"password send successfully"
        })


    }catch(error){


           return res.status(500).json({
            success:false,
            message:"password cant be send successfully"
        })
    }

}


exports.resertpassword= async(res,req)=>{
    try{

        const {password,confirmpassword,token}=req.body;
        if(password!==confirmpassword){
            return res.status(200).json({
            success:true,
            message:"password doesnt match"
        })
        }

        const userdetails= await User.findOne({token:token});

        if (!userdetails){
                return res.status(200).json({
            success:false,
            message:"token doesnt match match"
        })

        }


        if(userdetails.resetpasswordexpire<Date.now()){
                 return res.status(403).json({
            success:false,
            message:"token doesnt match match"
        })

        }


        const hashedpassword=await bcrypt.hash(password,10);

        await user.findOneAndUpdate(
            {token:token},
            {password:hashedpassword},
            {new:true},
        )

            return res.status(200).json({
            success:true,
            message:"password reset successfully "
        });

    }
    catch(error){

            return res.status(500).json({
            success:false,
            message:"token doesnt match match"
        })

    }
}