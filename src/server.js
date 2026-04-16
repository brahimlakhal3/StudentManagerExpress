require('./database');

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser')

const authRoute = require('./routes/auth');
const studentRoute = require('./routes/student')
const moduleRoute = require('./routes/module')


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:4200",
    credentials: true
}));

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/student", studentRoute);
app.use("/api/v1/module", moduleRoute)


app.listen(9500, () => console.log("Server running on port 9500"));