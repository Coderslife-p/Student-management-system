const mysql = require("mysql2");

const connection = mysql.createConnection({
    host : "localhost",
    user: "root",
    password : "Priya@b21",
    database : "student_db"
});

connection.connect((err) =>{
    if(err){
        console.log("error cnncting to  mySQL");
        return;
    }
    console.log("Connected to my database");
});

module.exports = connection;