const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));

const DB_FILE = path.join(__dirname, "db.json");

/* Helper: read DB */
function readDB(){
    const data = fs.readFileSync(DB_FILE);
    return JSON.parse(data);
}

/* Helper: write DB */
function writeDB(data){
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* GET all tasks */
app.get("/tasks", (req, res) => {
    const db = readDB();
    res.json(db.tasks);
});

/* ADD task */
app.post("/tasks", (req, res) => {
    const db = readDB();

    const newTask = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    };

    db.tasks.push(newTask);
    writeDB(db);

    res.json(newTask);
});

/* UPDATE task */
app.put("/tasks/:id", (req, res) => {
    const db = readDB();

    const task = db.tasks.find(t => t.id == req.params.id);

    if(task){
        task.completed = req.body.completed;
        writeDB(db);
    }

    res.json(task);
});

/* DELETE task */
app.delete("/tasks/:id", (req, res) => {
    const db = readDB();

    db.tasks = db.tasks.filter(t => t.id != req.params.id);

    writeDB(db);

    res.json({message:"deleted"});
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.listen(PORT, () => {
    console.log("Server running on http://localhost:" + PORT);
});
