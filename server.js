require("dotenv").config();

const path = require("path");
const cors = require("cors");
const express = require("express");
const { main } = require("./application");
const connectdb = require("./db");
const dns = require("dns");

const app = express();

dns.setServers(["8.8.8.8","8.8.4.4"]);

app.use(cors());
app.use(express.json());

connectdb();

app.use(express.static(path.join(__dirname, "frontend")));

app.post("/chat", async (req, res) => {
    try {
        const { text } = req.body;

        const result = await main(text);

        res.json({
            message: result
        });

    } catch(error) {
       
        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

app.listen(3002, () => {
});