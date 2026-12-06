const mongoose = require('mongoose');
const mailsender = require('../util/mailsender');
const OTPSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        otp: {
            type: String,
            required: true
        },
        createdAt: {
            type: Date,
            default: Date.now,
            expires: 60 * 5
        }
    }


});



async function sendemailverification(email,otp) {
    try{
        const mailresponse=await mailsender(email,`sending otp fromabhiazstudy`,otp);
        console.log("email sended sccussfully",mailresponse)
    }
    catch(error){
        console.log("error occured while sending message" ,error);
        throw error;
        
    }
}
OTPSchema.pre("save",async function(next){
    await sendemailverification(this.email,this.otp);
    next();
})

module.exports = mongoose.model("OTP", OTPSchema);


