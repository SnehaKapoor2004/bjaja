const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("BFHL API Running...");
});

app.use("/", require("./routes/bfhlRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});