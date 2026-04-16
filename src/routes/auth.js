const express = require("express");
const router = express.Router();
const database = require("../database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "ukOrsVbdnUpC9mGLxrqHR8RlXtZANaPBkvW8GOaVoch";

router.post("/register", async (request, response) => {
    const {name, email, password} = request.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "insert into teacher (name_teacher, email_teacher, password_teacher) values(?, ?, ?)";
    database.query(sql, [name, email, hashedPassword], (err, _) => {
        if (err) return response.status(500).json(err);
        response.json({message: "User created"});
    });
});


router.post("/login", (request, response) => {
    const {email, password} = request.body;
    const sql = "select * from teacher where email_teacher = ?";
    database.query(sql, [email], async (err, results) => {
        if (err) return response.status(500).json(err);
        if (results.length === 0) return response.status(404).json({message: "User not found"});
        const teacher = results[0];
        const isMatch = await bcrypt.compare(password, teacher.password_teacher);
        if (!isMatch) return response.status(400).json({message: "Wrong password"});
        const token = jwt.sign({id: teacher.id_teacher}, SECRET, {expiresIn: "1h"});
        response.cookie("token", token, {httpOnly: true, secure: false, sameSite: 'lax'})
        response.json({
            message: "hell oworlsdf",
            user: {
                name: teacher.name_teacher, email: teacher.email_teacher
            }
        });
    });
});


router.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.json({message: "Logged out"});
});

module.exports = router;