const express = require("express");
const app = express()
const db = require("../db");
const studentsRouter = express.Router();
app.use(express.json())

studentsRouter.get('/students',async (req,res) => {
    try{
        const [students] = await db.execute("SELECT * FROM students");
        res.json({success:true,data:students});
    }catch(error){
        res.status(500).json({success: true,data: "Something Went Wrong"})
    }
})

 module.exports = studentsRouter