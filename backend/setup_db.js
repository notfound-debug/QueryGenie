const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs'); // Import the File System module

// 1. Define the folder path
const dbFolder = path.resolve(__dirname, 'database');

// 2. CHECK: If the folder doesn't exist, create it automatically
if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder);
    console.log("Created missing 'database' folder.");
}

// 3. Create database file inside that folder
const dbPath = path.join(dbFolder, 'sales.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // Create the Table
    db.run(`CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_name TEXT,
        category TEXT,
        amount REAL,
        sale_date DATE,
        region TEXT
    )`);

    // Insert Mock Data
    const stmt = db.prepare(`INSERT INTO transactions (product_name, category, amount, sale_date, region) VALUES (?, ?, ?, ?, ?)`);
    
    const mockData = [
        ['Laptop', 'Electronics', 1200.50, '2023-01-15', 'North'],
        ['Mouse', 'Electronics', 25.00, '2023-01-16', 'North'],
        ['Coffee Table', 'Furniture', 150.00, '2023-02-10', 'West'],
        ['Headphones', 'Electronics', 80.00, '2023-02-12', 'East'],
        ['Office Chair', 'Furniture', 200.00, '2023-03-05', 'South'],
        ['Monitor', 'Electronics', 300.00, '2023-03-10', 'West']
    ];

    mockData.forEach(row => stmt.run(row));
    stmt.finalize();

    console.log("SUCCESS: Database 'sales.db' created with mock data at:", dbPath);
});

db.close();