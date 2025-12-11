const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const { spawn } = require('child_process');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to Database
const dbPath = path.resolve(__dirname, 'database', 'sales.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error("DB Error:", err.message);
    else console.log("Connected to SQLite database.");
});

// 2. The Main Endpoint
app.post('/ask', (req, res) => {
    const userQuestion = req.body.question;

    if (!userQuestion) {
        return res.status(400).json({ error: "No question provided" });
    }

    console.log("1. Received Question:", userQuestion);

    // 3. Call Python Script (The "Translator")
    // NOTE: Adjust the path '../ai_service/sql_generator.py' if your folder structure is different
    const pythonProcess = spawn('python', ['../ai_service/sql_generator.py', userQuestion]);

    let generatedSQL = "";

    pythonProcess.stdout.on('data', (data) => {
        generatedSQL += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        console.error(`Python Error: ${data}`);
    });

    pythonProcess.on('close', (code) => {
        generatedSQL = generatedSQL.trim();
        console.log("2. Generated SQL:", generatedSQL);

        // Safety Check: If Python returned an API error
        if (generatedSQL.includes("API_ERROR") || generatedSQL.includes("ERROR")) {
            return res.status(500).json({ error: "AI Generation Failed", details: generatedSQL });
        }

        // 4. Execute the SQL (The "Execution")
        db.all(generatedSQL, [], (err, rows) => {
            if (err) {
                console.error("SQL Execution Error:", err.message);
                return res.status(400).json({ 
                    error: "Invalid SQL generated", 
                    sql: generatedSQL, 
                    db_error: err.message 
                });
            }

            console.log(`3. Found ${rows.length} rows.`);
            res.json({ 
                sql: generatedSQL, 
                result: rows 
            });
        });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});