const mongoose = require('mongoose');
const CourseProgressschema = new mongoose.Schema({
    courseid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    },
    completedvedio: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubSection"
    }]


});

module.exports = mongoose.model("CourseProgress", CourseProgressschema);


