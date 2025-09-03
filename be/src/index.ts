import express from "express"
import { createClient } from "redis";

const app = express();
app.use(express.json())

const client = createClient();

app.post("/submit", async (req, res) => {
    const problemId = req.body.problemId;
    const code = req.body.code;
    const language = req.body.language;

    try {
        await client.LPUSH("problems", JSON.stringify({code, language, problemId}))
        res.status(200).send("Submission recieved and stored")
    } catch (e) {
        console.error("Redis error" + e)
        res.status(500).send("Internal server error")
    }
})

async function startServer() {
    try {
        await client.connect();
        console.log("Conecting to redis")

        app.listen(3000, () => {
            console.log("Server running on port 3000")
        })
    } catch (e) {
        console.error("Failed to conect to server" + e)
    }
}
startServer();

