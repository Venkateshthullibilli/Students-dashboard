const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/auth');
const cookieParser = require('cookie-parser'); 
const studentsRouter = require('./routes/students');
const toggleRouter = require('./routes/toggle');

const app = express();
app.use(cookieParser());
const port = 5000;

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use('/user',authRouter)
app.use('/user',studentsRouter)
app.use('/user',toggleRouter)


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

