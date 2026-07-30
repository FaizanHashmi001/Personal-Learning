const mysql = require("mysql2")
require("dotenv").config()


const db = mysql.createPool({
    host:process.env.db_host,
    user:process.env.db_user,
    password:process.env.db_password,
    database:process.env.db_name,
    connectionLimit:15
});

db.query("select 1",(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("database Connected");
    }
});


module.exports = db;