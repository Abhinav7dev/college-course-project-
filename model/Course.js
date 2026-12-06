const mongoose = require('mongoose');
const Courseschema = new mongoose.Schema({
    coursename: {
        type: string
    },
    coursedescription: {
        type: string
    },

    instructor: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", required: true,

    }],

    whatyoueilllearn: {
        type: string

    },

    coursecontent: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section", required: true,

    }],
    ratingandreview: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "RatingAndReview",
    }],
    tag: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",

    },
    price: {
        type: Number,
        required: true,

    },
    thumbnail: {
        type: String,
        required: true,
    },
    Studentenrolled: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", required: true
    }]



});

module.exports = mongoose.model("Course", Courseschema);


