require("dotenv").config();

const { faker } = require("@faker-js/faker");
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const bcrypt = require("bcrypt");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

let getRandomUser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
    ];
};

// ================= HOME ROUTE =================

app.get("/", (req, res) => {

    const q = "SELECT COUNT(*) AS totalUsers FROM user";

    connection.query(q, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        let count = result[0].totalUsers;
        res.render("home.ejs", { count });

    });

});

// ================= SHOW USERS =================

app.get("/user", (req, res) => {

    const q = "SELECT * FROM user";

    connection.query(q, (err, users) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.render("showusers.ejs", { users });

    });

});

// ================= EDIT FORM =================

app.get("/user/:id/edit", (req, res) => {

    const { id } = req.params;

    const q = "SELECT * FROM user WHERE id = ?";

    connection.query(q, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        let user = result[0];

        res.render("edit.ejs", { user });

    });

});

// ================= UPDATE USER =================

app.patch("/user/:id", (req, res) => {

    const { id } = req.params;
    const { password: formPass, username: newUsername } = req.body;

    const q = "SELECT * FROM user WHERE id = ?";

    connection.query(q, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        const user = result[0];

        bcrypt.compare(formPass, user.password, (err, isMatch) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Error checking password");
            }

            if (!isMatch) {
                return res.send("Wrong Password");
            }

            const q2 = "UPDATE user SET username = ? WHERE id = ?";

            connection.query(q2, [newUsername, id], (err) => {

                if (err) {
                    console.log(err);
                    return res.status(500).send("Database Error");
                }

                res.redirect("/user");

            });

        });

    });

});

// ================= ADD USER FORM =================

app.get("/user/new", (req, res) => {

    res.render("add.ejs");

});

// ================= ADD USER =================

app.post("/user/new", (req, res) => {

    const { newId, newUser, newEmail, newPass } = req.body;

    bcrypt.hash(newPass, 10, (err, hashedPassword) => {

        if (err) {
            console.log(err);
            return res.send("Error");
        }

        const q =
            "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";

        connection.query(
            q,
            [newId, newUser, newEmail, hashedPassword],
            (err) => {

                if (err) {
                    console.log(err);
                    return res.status(500).send("Database Error");
                }

                res.redirect("/user");

            }
        );

    });

});

// ================= DELETE FORM =================

app.get("/user/:id/delete", (req, res) => {

    const { id } = req.params;

    const q = "SELECT * FROM user WHERE id = ?";

    connection.query(q, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        let user = result[0];

        res.render("delete.ejs", { user });

    });

});

// ================= DELETE USER =================

app.delete("/user/:id", (req, res) => {

    const { id } = req.params;
    const { email: formEmail, password: formPass } = req.body;

    const q = "SELECT * FROM user WHERE id = ?";

    connection.query(q, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        if (result.length === 0) {
            return res.send("User not found");
        }

        const user = result[0];

        if (formEmail !== user.email) {
            return res.send("Wrong Email");
        }

        bcrypt.compare(formPass, user.password, (err, isMatch) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Error checking password");
            }

            if (!isMatch) {
                return res.send("Wrong Password");
            }

            const q2 = "DELETE FROM user WHERE id = ?";

            connection.query(q2, [id], (err) => {

                if (err) {
                    console.log(err);
                    return res.status(500).send("Database Error");
                }

                res.redirect("/user");
            
            console.log("FORM PASSWORD:", formPass);
            console.log("DATABASE PASSWORD:", user.password);

            });

        });

    });

});

// ================= SERVER =================

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});