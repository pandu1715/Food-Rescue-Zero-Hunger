const db = require("../db");

exports.createRequest = (data, callback) => {
    const sql = "INSERT INTO requests(donation_id,receiver_name,status) VALUES(?,?,'Pending')";
    db.query(sql, [data.donation_id, data.receiver_name], callback);
};