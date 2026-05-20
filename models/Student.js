const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type: Number,
        required: true
    },
    couse:{
        type: String,
        default: 'Full stack'
    },
    isActive:{
        type: Boolean,
        default: true
    }
}, {timestamps: true})

module.exports = mongoose.model('Student', studentSchema);