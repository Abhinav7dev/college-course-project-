const mongoose = require('mongoose');
const { resetpasswordtoken } = require('../controllers/resetpasword');
const Userschema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    }, lastname: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true

    },
    password: {
        type: String,
        required: true

    },
    accountype: {
        type: String,

        enum: ["Admin", "Student", "Instructor"],
        required: true


    },
    additionaldetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profile",
        required: true
    },
    course: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    }],
    image: {
        type: String,
        required: true
    },
    token:{
        type:String,

    },resetpasswordexpire:{
        type:date
    },

    courseprogress: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "CourseProgress"
    }]
});

module.exports = mongoose.model("User", Userschema);


