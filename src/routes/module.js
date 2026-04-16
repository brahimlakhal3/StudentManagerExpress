const express = require('express')
const route = express.Router()
const auth = require('../middleware/authMiddleware')
const database = require('../database')

route.post('', auth, (req, res) => {
    const userID = req.userId;
    const title = req.body.title

    const sql = "insert into express_student_manager.module (title_module, id_teacher) VALUES (?,?)"
    database.query(sql, [title, userID], (err, _) => {
        if (err) return res.status(500).json(err);
        res.json({message: "module created"});
        console.log(title)
    })
})

route.get('',auth,(req, res) => {

    const userID = req.userId;

    const sql = `
        select module.id_module, module.title_module
        from express_student_manager.module,
             express_student_manager.teacher
        where teacher.id_teacher = ?
    `
    database.query(sql, [userID], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({result: result});
    });
})

module.exports = route;