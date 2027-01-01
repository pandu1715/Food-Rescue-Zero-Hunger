const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

/* REGISTER */
app.post("/register", (req, res) => {
    const { name, email, password, role } = req.body;

    db.query(
        "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
        [name, email, password, role],
        (err) => {
            if (err) {
                console.log(err);
                return res.send("Error");
            }
            res.send("Registered Successfully");
        }
    );
});

/* LOGIN */
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.send("Error");
            }

            if (result.length > 0) {
                res.json(result[0]);
            } else {
                res.send("Invalid");
            }
        }
    );
});

/* DONATE */
app.post("/donate", (req, res) => {
    const { donor_id, food, qty, time, loc } = req.body;

    db.query(
        "INSERT INTO donations(donor_id,food_name,quantity,expiry_time,location,status) VALUES(?,?,?,?,?,'Available')",
        [donor_id, food, qty, time, loc],
        (err) => {
            if (err) {
                console.log(err);
                return res.send("Error");
            }
            res.send("Donation Added");
        }
    );
});

/* VIEW DONATIONS */
app.get("/donations", (req, res) => {
    db.query("SELECT * FROM donations", (err, data) => {
        if (err) {
            console.log(err);
            return res.send("Error");
        }
        res.json(data);
    });
});

/* ASSIGN DELIVERY */
app.post("/assign", (req, res) => {
    const { id, name, phone } = req.body;

    db.query(
        "INSERT INTO deliveries(donation_id,delivery_person,phone,status) VALUES(?,?,?,'Assigned')",
        [id, name, phone],
        (err) => {
            if (err) {
                console.log(err);
                return res.send("Error");
            }
            res.send("Delivery Assigned");
        }
    );
});

/* VIEW DELIVERIES */
app.get("/deliveries", (req, res) => {
    db.query("SELECT * FROM deliveries", (err, data) => {
        if (err) {
            console.log(err);
            return res.send("Error");
        }
        res.json(data);
    });
});

app.listen(5000, () => console.log("Server Running http://localhost:5000"));