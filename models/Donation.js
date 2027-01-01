const db = require("../db");

exports.addDonation = (data, callback) => {
    const sql = "INSERT INTO donations(donor_id,food_name,quantity,expiry_time,location,status) VALUES(?,?,?,?,?,'Available')";
    db.query(sql, [
        data.donor_id,
        data.food_name,
        data.quantity,
        data.expiry_time,
        data.location
    ], callback);
};

exports.getDonations = (callback) => {
    db.query("SELECT * FROM donations", callback);
};