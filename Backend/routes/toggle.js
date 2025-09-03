const express = require("express");
const app = express()
const db = require("../db");
const toggleRouter = express.Router();
app.use(express.json())


toggleRouter.put('/students/:id/toggle', async (req,res) => {
    try {
        const {id} = req.params;
        const [rows] = await db.execute("SELECT * FROM students WHERE id = ?",[id])
        const currentStatus = rows[0].status 
        const newStatus = currentStatus === "Present" ? "Absent" : "Present";
        await db.execute("UPDATE students SET status = ? WHERE id = ?",[newStatus,id])
        res.json({success: true,status: newStatus})
    }catch(error){
        res.json({success:false,message: "Server Error"})
    }
})

module.exports = toggleRouter



