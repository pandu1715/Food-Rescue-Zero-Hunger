const db = require("../db");

exports.createUser = (user, callback) => {
    const sql = "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)";
    db.query(sql, [user.name, user.email, user.password, user.role], callback);
};

exports.loginUser = (user, callback) => {
    const sql = "SELECT * FROM users WHERE email=? AND password=?";
    db.query(sql, [user.email, user.password], callback);
};