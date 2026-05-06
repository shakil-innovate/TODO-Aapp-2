const mysql2=require("mysql2/promise");
require("dotenv").config();

const db=mysql2.createPool({
    host:precess.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT || 3006
});

console.log("MYSQL connected!");

module.exports=db;