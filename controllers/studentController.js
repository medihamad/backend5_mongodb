const Student = require('../models/Student');

const createStudent = async(req, res)=>{
    try{
        const { name, age } = req.body;
        const student = await Student.create({
            name,
            age
        })

        if(!name || !age) return res.status(400).json({
            message: 'name and age are required'
        })

        res.status(201).json({
            message: 'student created'
        })
    }
    catch(err){
        res.status(400).json({
            message: err.message
        })
    }
}

const getStudents = async (req, res)=>{
    
    try{
        const students = await Student.find();

        res.status(200).json({
            data: students
        })
    }
    catch(err){
        res.status(500).json({
            message: err.message
        })
    }
    const students = await Student.find();

    
}

module.exports = {
    createStudent,
    getStudents
}