const express = require('express');
const router = express.Router();
const database = require('../database')
const auth = require('../middleware/authMiddleware')


router.post('/', auth, async (req, res) => {
    const userID = req.userId;
    const {name} = req.body;

    const sql = "insert into express_student_manager.student (name_student, id_teacher) values (?,?)"
    database.query(sql, [name, userID], (err, _) => {
        if (err) return res.status(500).json(err);
        res.json({message: "student created"});
        console.log(name)
    });
});

router.get('/', auth, async (req, res) => {
    const userID = req.userId;

    const sql = `
        select student.id_student,student.name_student
        from express_student_manager.student,
             express_student_manager.teacher
        where teacher.id_teacher = ?
    `
    database.query(sql, [userID], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({result: result});
    });
});


router.get('/:id', auth, async (req, res) => {
    const userID = req.userId;
    const studentID = req.params.id

    const sql = `
        select student.id_student,student.name_student
        from express_student_manager.student,
             express_student_manager.teacher
        where teacher.id_teacher = ?
        and student.id_student = ?
    `
    database.query(sql, [userID,studentID], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
});

module.exports = router;


