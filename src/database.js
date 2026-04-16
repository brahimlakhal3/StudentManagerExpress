const mysql = require('mysql2');


const database = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123',
    port: 3306,
    database: 'express_student_manager',
})

database.connect(error => {
    if (error) console.log("database error : " + error)
    else console.log("Database Connected");
});

module.exports = database;
