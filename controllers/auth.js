//sendotp

const Profile= require("../model/Profile");
const User= require("../model/User");
const OTP= require("../model/otp");
const otpgenrator= require("otp-generator");
const bcrypt= require("bcrypt");
const jwt= require ("jsonwebtoken");
require("dotenv").config();




exports.sendOTP=async(res,req)=>{
try{
        const{email}=req.body;

    const checkuserpresent= await User.findOne({email});
    if(checkuserpresent){
        return res.status(401).json({
            success:false,
            message:'user already exsist'
        })
    } 

    var otp=otpgenrator.generate(6,{
        upperCaseAlphabets:false,
        lowerCaseAlphabets:false,
        specialChars:false
    });


    console.log("otpgenrated scuessfuly ",otp);

    let result= await OTP.findOne({otp:otp});
    while(result){
        otp=otpgenrator.generate(6,{
        upperCaseAlphabets:false,
        lowerCaseAlphabets:false,
        specialChars:false
    });
    result= await OTP.findOne({otp:otp});
    }
     

    const otppayload={email,otp};
    const otpbody=await OTP .create(otppayload);
    console.log(otpbody);

     return res.status(200).json({
        success:true,
        message:'otp sended scussesfully',
        otp
    })

}
catch(error){
    console.log(error);
    return res.status(500).json({
        success:false,
        message:error.message,
     
    }) 
    

}
}
//login


exports.signup=async (req,res) => {
    //data fetch from body
 try{
       const {
        firstname,
        lastname,
        email,
        password,
        confirmpassword,
        accountype,
        contactno,
        otp
    }= req.body;

      //validate  karlo
    if( !firstname||
        !lastname||
        !email||
        !password||
        !confirmpassword||
        !accountype||
        !otp)return res.status(403).json({
            success:false,
            message:'all feild are not filled'

        })
    
   // dono match karo password
    if(password!==confirmpassword) return res.status(400).json({
            success:false,
            message:'you entered password is diffrent from other one '

        }) ;


        // checking exisisting user 

        const exsistinguserfind= await User.findOne({email});
        if(exsistinguserfind){
           return res.status(400).json({
            success:false,
            message:'user already exsit  '

        }) 
        }


    // recent otp
 const recentotp=(await OTP.find({email})).toSorted({createdAt:-1}).limit(1);

 console.log(recentotp);

 if(recentotp.length==0)return res.status(400).json({
    success:false,
    message:"otp expired resend otp"
 });

 elseif(otp!=recentotp.otp)
    return res.status(400).json({
    success:false,
    message:"wrong otp"
 });




 const hashpassword= await  bcrypt.hash(password,10);
 const Profiledetail= await Profile.create({
    gender:null,
    dateofbirth:null,
    about:null,
    contactnumber:null,

 });

 const user = await User.create({
    firstname,
    lastname,
    contactnumber,
    password:hashpassword,
    accountype,
    additionalinformation:Profiledetail._id,
    image:"https://api.dicebar.com/5.x/initials/svg?seed=${firstname} ${lastname}"
 })
 return  res.status(200).json({
    success:true,
    message:'user is succesfully registered',
    user
 })
 }
 catch(error){
    console.log(error.message);
     return  res.status(500).json({
    success:false,
    message:'user is not registred  '
 })


 }


 }
     // password hatch  karke db mai store karlo
     



    






//login
exports.login= async(res,req)=>{

    try{
        //get data from req bosy 

        const {email,password}=req.body;
        //valdation 
        if(!email||!password)return res.status(403).json({
            success:false,
            message:"all feild are not filled"
        });
        //user check exit or not //
        const exsistinguser = await  User.findOne({email}).populate("additionaldetail");
        if(!exsistinguser){
            return res.status(403).json({
                success:false,
                message:"user is not registered please signup to register user"
            })
        }

        if (await  bcrypt.compare (password,user.password)){

            const payload= {
                email:user.email,
                id:user._id,
                accountype:user.accountype,
            }
            const token = jwt.sign (payload ,process.env.JWT_SECRET,{
                expiresIn:"2h"
            })

            user.token= token ;
            user.password=undefined ;
            const option = {
                expires:new Date(Date.now()+3*24*60*60*1000),
                httpOnly:true
            }

            res.cookie("token",token,option).status(200).json ({
                success:true,
                token,
                user,
                message:"u are logged in successfully"
            })
        }
        else{
            return res.status(401).json({
                succes:false,
                message:'cannot login as password is in correct '
            })
        }

    }
    catch(error){
          console.log(error.message);
     return  res.status(500).json({
    success:false,
    message:'user is not registred login failure '
 })

    }

}
// //change password 

exports.changepassword= async(req,res)=>{
    try{
        //get data
        const {email}= req.body;
        

        //get oldpass
        //get new password
        //walidation
        //update password 
        //send mail 
        //return response 

    }
    catch(error){
    console.log(error.message);
      return  res.status(500).json({
    success:false,
    message:'Password is not changed'
 })

    }
}