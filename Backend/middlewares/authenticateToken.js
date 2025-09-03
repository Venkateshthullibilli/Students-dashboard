const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const db = require("../db");
dotenv.config();

const secretKey = process.env.SECRET_KEY;

const authenticateToken = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if(!token){
      return res.status(401).json({success: false, message: "Invalid token"})
    }

    const payload = await jwt.verify(token,secretKey)
    req.user = payload
    next()
   
  } catch (error) {
   return res.status(400).json({success: false,message: error.message})
  }
};

module.exports = { authenticateToken };
