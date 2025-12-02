const express = require("express");
const cors = require("cors")
const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json())
app.get("/", (req, res) => {
    res.send("users sesrver is runing!")
})

const userData = [
    {id: 1,name: "sumon", email: "sumon@mail.com"},
    {id: 2,name: "moshiur", email: "moshiur@mail.com"},
    {id: 3,name: "rahman", email: "rahman@mail.com"},
    {id: 4,name: "redwon", email: "redwon@mail.com"},
    {id: 5,name: "jishan", email: "jishan@mail.com"},
    {id: 6, name: "ruhul", email: "ruhul@mail.com"}
];
app.get("/user", (req, res) => {
    res.send(userData)
});

app.post("/user", (req, res) => {
    console.log("working on client!");
    const newData = req.body;
    newData.id = userData.length + 1;
    userData.push(newData);
    res.send(newData);
    
    
    
})
app.listen(port, () => {
    console.log(`server listen on port ${port}`);
    
})