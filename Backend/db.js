// const mysql = require("mysql2/promise")
// const dotenv = require('dotenv')
// dotenv.config()

// const host = process.env.HOST;
// const user = process.env.USER;
// const password = process.env.PASSWORD;
// const database = process.env.DATABASE

// const db = mysql.createPool({
//     host: host,
//     user: user,
//     password: password,
//     database: database
// })

// (async()=> {
//     try {
//         const connection = await db.getConnection()
//         console.log("Database connected Successfully!")
//         connection.release()
//     } catch (error) {
//         console.log("Error connecting to the database",error)
//     }
// })();

// module.exports = db

const mysql = require("mysql2/promise");
const dotEnv = require("dotenv")
dotEnv.config()


const host = process.env.HOST;
const user = process.env.USER;
const password = process.env.PASSWORD;
const database = process.env.DATABASE

const db = mysql.createPool({
  host,
  user,
  password,
  database
});

(async () => {
  try {
    const connection = await db.getConnection();
    console.log("✅ Database connected successfully");
    connection.release(); // release back to pool
  } catch (err) {
    console.error("❌ Error connecting to the database:", err);
  }
})();


module.exports = db;
