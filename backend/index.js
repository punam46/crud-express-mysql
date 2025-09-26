import cors from "cors"
import express from "express"
import mysql from "mysql"
const app = express()
app.use(express.json())
app.use(cors())


 const db=mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database:"crud operations"
})

app.get("/", (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, data) => {
        if (err) return res.json("Error");
        return res.json(data);
    })
});


app.post('/create', (req, res) => {
    const sql = "INSERT INTO student (Name, Email) VALUES (?, ?)";
    db.query(sql, [req.body.name, req.body.email], (err, result) => {
        if (err) return res.json("Error");
        return res.json("Student created successfully");
    });
});

app.put('/update/:id', (req, res) => {
    const sql = "UPDATE student SET Name = ?, Email = ? WHERE ID = ?"
;
    db.query(sql,[req.body.name, req.body.email, req.params.id],
 (err, result) => {
        if (err) return res.json("Error");
        return res.json("Student updated successfully");
    });
});

app.delete('/delete/:id', (req, res) => {
    const sql = "DELETE FROM student WHERE ID =?";
;
    db.query(sql,[req.params.id],
 (err, result) => {
        if (err) return res.json("Error");
        return res.json("Student updated successfully");
    });
});




app.listen(8000, () => {
    console.log("Server is listening on PORT 8000")
})