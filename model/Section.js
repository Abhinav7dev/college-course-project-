const mongoose = require('mongoose');
const Sectionsschema = new mongoose.Schema({
    sectionname: {
        type: string,
        required: true
    },
    subsection: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "SubSection"
    }]


});

module.exports = mongoose.model("Section", Sectionsschema);


