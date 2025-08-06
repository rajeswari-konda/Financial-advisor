require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const oracledb = require('oracledb');
const { Configuration, OpenAIApi } = require('openai');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔧 Update with your Oracle DB credentials
const dbConfig = {
  user: "system",
  password: "database",
  connectString: "localhost/orclpdb1" // change if needed
};

// 🔧 OpenAI Configuration
const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENAI_API_KEY, // 🔐 loaded securely
  })
);

// 🧑‍💼 LOGIN or CREATE USER
app.post('/login', async (req, res) => {
  const { username } = req.body;
  try {
    const conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      `SELECT * FROM users WHERE username = :username`,
      [username]
    );
    if (result.rows.length === 0) {
      // Auto-create new user
      await conn.execute(
        `INSERT INTO users (username) VALUES (:username)`,
        [username],
        { autoCommit: true }
      );
    }
    await conn.close();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 💰 SAVE INCOME
app.post('/income', async (req, res) => {
  const { username, income } = req.body;
  try {
    const conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `MERGE INTO income i USING DUAL ON (i.username = :username)
       WHEN MATCHED THEN UPDATE SET amount = :income
       WHEN NOT MATCHED THEN INSERT (username, amount) VALUES (:username, :income)`,
      [username, income, username, income],
      { autoCommit: true }
    );
    await conn.close();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➕ ADD TRANSACTION
app.post('/transactions', async (req, res) => {
  const { username, amount, reason } = req.body;
  try {
    const conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `INSERT INTO transactions (username, amount, reason)
       VALUES (:username, :amount, :reason)`,
      [username, amount, reason],
      { autoCommit: true }
    );
    await conn.close();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📄 GET TRANSACTIONS
app.get('/transactions/:username', async (req, res) => {
  const { username } = req.params;
  try {
    const conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      `SELECT amount, reason FROM transactions WHERE username = :username`,
      [username]
    );
    await conn.close();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🤖 AI Chat Endpoint
app.post('/chat', async (req, res) => {
  const { message } = req.body;
  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful AI finance assistant." },
        { role: "user", content: message }
      ]
    });
    const reply = completion.data.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🏁 Start server
app.listen(3001, () => console.log("✅ Backend running on http://localhost:3001"));
