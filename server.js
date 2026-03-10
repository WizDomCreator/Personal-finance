'use strict';

const { DatabaseSync } = require('node:sqlite');
const http             = require('node:http');
const fs               = require('node:fs');
const path             = require('node:path');

// ─── Database ────────────────────────────────────────────────────────────────

const db = new DatabaseSync(path.join(__dirname, 'finance.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id         TEXT    PRIMARY KEY,
    type       TEXT    NOT NULL,
    amount     REAL    NOT NULL,
    category   TEXT    NOT NULL,
    date       TEXT    NOT NULL,
    note       TEXT    DEFAULT '',
    created_at INTEGER NOT NULL
  )
`);

const stmtAll    = db.prepare('SELECT * FROM transactions ORDER BY date DESC, created_at DESC');
const stmtInsert = db.prepare('INSERT INTO transactions (id, type, amount, category, date, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
const stmtDelete = db.prepare('DELETE FROM transactions WHERE id = ?');

// ─── Helpers ─────────────────────────────────────────────────────────────────

function toJSON(row) {
  return {
    id:        row.id,
    type:      row.type,
    amount:    row.amount,
    category:  row.category,
    date:      row.date,
    note:      row.note,
    createdAt: row.created_at
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end',  ()    => resolve(body));
    req.on('error', reject);
  });
}

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// ─── Server ───────────────────────────────────────────────────────────────────

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  // Serve index.html
  if (req.method === 'GET' && url.pathname === '/') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
    return;
  }

  // CORS preflight
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  // GET /api/transactions
  if (req.method === 'GET' && url.pathname === '/api/transactions') {
    send(res, 200, stmtAll.all().map(toJSON));
    return;
  }

  // POST /api/transactions
  if (req.method === 'POST' && url.pathname === '/api/transactions') {
    const txn = JSON.parse(await readBody(req));
    stmtInsert.run(txn.id, txn.type, txn.amount, txn.category, txn.date, txn.note || '', txn.createdAt);
    send(res, 201, { ok: true });
    return;
  }

  // DELETE /api/transactions/:id
  const del = url.pathname.match(/^\/api\/transactions\/(.+)$/);
  if (req.method === 'DELETE' && del) {
    stmtDelete.run(del[1]);
    send(res, 200, { ok: true });
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`\n  Finance Tracker running at http://localhost:${PORT}\n`);
  console.log('  Open that URL in your browser. Press Ctrl+C to stop.\n');
});
