const  express = require("express");
const cors = require("cors")
const app = express();
const port = process.env.PORT || 3000;
app.use(cors())
app.get("/", (req, res) => {
    res.send("users sesrver is runing!")
})

const userData = [
    {name: "sumon", email: "sumon@mail.com"},
    {name: "moshiur", email: "moshiur@mail.com"},
    {name: "rahman", email: "rahman@mail.com"},
    {name: "redwon", email: "redwon@mail.com"},
    {name: "jishan", email: "jishan@mail.com"},
    {name: "ruhul", email: "ruhul@mail.com"}
];
app.get("/user", (req, res) => {
    res.send(userData)
})
app.listen(port, () => {
    console.log(`server listen on port ${port}`);
    
})