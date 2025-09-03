const express = require("express");
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv')
const bcrypt = require("bcrypt");
const { validationSignupData } = require("../utils/validation");
const db = require("../db");
const app = express()
dotenv.config()
const authRouter = express.Router();

app.use(express.json())


const secretKey = process.env.SECRET_KEY;

authRouter.post("/signup", async (req, res) => {
  try {
    validationSignupData(req);
    const { name, email, password } = req.body;
    const [user] = await db.query("SELECT * FROM  Teachers WHERE email = ?", [
      email,
    ]);
    if (user.length > 0) {
      return res.json({ success: false, message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      "INSERT INTO Teachers(name,email,password) VALUES(?,?,?)",
      [name, email, hashedPassword]
    );
    res.status(201).json({ success: true, message: "User Registered Successfully!" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const [user] = await db.execute("SELECT * FROM Teachers WHERE email = ?", [
      email,
    ]);
    console.log(user)
    if (user.length === 0) {
      return res.status(400).json({ success: false, message: "User does not exist" });
    }
    const isPasswordMatch = await bcrypt.compare(password,user[0].password);
    if (!isPasswordMatch) {
      return res.status(400).json({ success: false, message: "Invalid password" });
    }

    const payload = {
      id: user[0].id
    }
    const token = jwt.sign(payload, secretKey, {
      expiresIn: "1h",
    });
    res.cookie('token',token)
    return res.json({success:true,message: token})
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
});


authRouter.post('/logout',async(req,res)=> {
  res.cookie("token",null,{
    expires: new Date(Date.now()),
  })
  res.json({success: true,message: "Logout successfully!"})
})


module.exports = authRouter;
