const User = require('../models/User');
const Student = require('../models/Student');
const bcrypt = require('bcrypt');

async function addUser(req,res) {
    try {
        let user = new User(req.body);
        let encryptedPass = bcrypt.hashSync(req.body.password,10);
        user.password = encryptedPass;
        await user.save();
        res.redirect('/');
    } catch (err) {
        console.log(err);
    }
}

async function doLogin(req,res) {
    try {
        let user = await User.findOne({email: req.body.email});
        if (user) {
            let validPassword = await bcrypt.compare(req.body.password,user.password);
            if (validPassword) {
                let students = await Student.find({});
                if (user.userType === 'admin') {
                    res.render('welcomeadmin',{
                    students: students
                    });
                } else {
                    res.render('welcomestudent');
                }
            } else {
                res.end('<h1> Invalid email/password .');
            }
        } else {
            res.end('<h1> User does not exist..');
        }

    } catch (err) {
        console.log(err);
    }
}

module.exports = {
    addUser,
    doLogin
}