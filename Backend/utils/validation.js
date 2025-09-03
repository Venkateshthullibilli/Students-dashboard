const validator = require('validator');

 const validationSignupData = (req) => {
    const {name,email,password} = req.body
if(!name){
    throw new Error("Name is not valid")
}else if (!validator.isEmail(email)){
    throw new Error('Email is not valid')
}else if (!validator.isStrongPassword(password)){
    throw new Error('Please enter a strong password')
} 
 }

module.exports = {validationSignupData}