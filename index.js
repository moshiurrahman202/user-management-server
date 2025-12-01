const  express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("users sesrver is runing!")
})

app.listen(port, () => {
    console.log(`server listen on port ${port}`);
    
})