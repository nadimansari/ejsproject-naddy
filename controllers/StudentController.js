const Student = require('../models/Student');
const cloudinary = require('cloudinary').v2;

async function addStudent(req,res) {
    try {
        let student = new Student(req.body);
        if(req.file){
            cloudinary.config({
                cloud_name: 'dswtkylvz',
                api_key: '587757337974891',
                api_secret: 'pUpBINXEHQnOKCWmOGfh1Nffrow'
            })
            const result = await cloudinary.uploader.upload(req.file.path);
            student.studentImage = result.secure_url;   
        }
        await student.save();
        let students = await Student.find({});
        res.render('studentlist',{
            students: students
        });
    } catch (err) {
        console.log(err);
    }
}

async function deleteStudent(req,res) {
    try {
        let id = req.params._id;
        await Student.deleteOne({_id: id});
        let students = await Student.find({});
        res.render('welcomeadmin',{
            students: students
        });
    } catch (err) {
        console.log(err);
    }
}

async function editStudentPage(req,res) {
    try
    {
        let id=req.params._id;
        let student=await Student.findOne({_id:id})
        if(student){
            res.render('studenteditpage',{
                student:student
            })
        } 
        else{
            res.render('/');
        }   
    } catch(err){
        console.log(err);
        
    }
}

async function updateStudent(req,res) {
    try {
        const id = req.params._id;
        let student = await Student.findOne({ _id:id });
        if (student) {
            student.rollNo = req.body.rollNo;
            student.studentName = req.body.studentName;
            student.fatherName = req.body.fatherName;
            student.course = req.body.course;
            student.branch = req.body.branch;
            student.yearOfAdmission = req.body.yearOfAdmission;
            await student.save();
            let students = await Student.find({});
            res.render('welcomeadmin',{
                students: students
            });
        } else {
          res.end("Student not found....");
        }
    } catch (err) {
        console.log(err);
    }
}

module.exports = {
    addStudent,
    deleteStudent,
    editStudentPage,
    updateStudent
}