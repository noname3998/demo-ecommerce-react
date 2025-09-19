const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "shopdb"
});

db.connect(err => {
    if (err) {
        console.error("Lỗi kết nối MySQL:", err);
        return;
    }
    console.log("MySQL connected!");
});

app.get("/products", (req, res) => {
    db.query("SELECT * FROM product", (err, results) => {
        if (err) {
            console.error("Lỗi query:", err);
            res.status(500).send("Database error");
            return;
        }
        res.json(results);
    });
});

// Đăng ký user
app.post("/auth/register", (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: "Thiếu dữ liệu" });
    }

    const sql = "INSERT INTO users (username, email, password_) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error("Lỗi MySQL:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json({ message: "Đăng ký thành công!", userId: result.insertId });
    });
});


app.post("/auth/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password_ = ?";
    db.query(sql, [email, password], (err, results) => {
        if (err) {
            console.error("Lỗi đăng nhập:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (results.length > 0) {
            res.json({ message: "Đăng nhập thành công", user: results[0] });
        } else {
            res.status(401).json({ error: "Sai email hoặc mật khẩu" });
        }
    });
});

app.listen(5000, () => console.log("Server chạy tại http://localhost:5000"));
