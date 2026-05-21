// Designer Deck — Simple Server
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = 'designerdeck_secret_2026';
const DB_PATH = path.join(__dirname, 'designerdeck.db');

app.use(cors({ origin: '*' }));
app.use(express.json());

// Serve the single combined HTML file for ALL non-API routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'designer_deck.html'));
});
app.get('/designer_deck.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'designer_deck.html'));
});

// Also serve any static files that exist
app.use(express.static(__dirname));

// DB setup
let SQL, db;
async function initDb() {
  const initSqlJs = require('sql.js');
  SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
  } else {
    db = new SQL.Database();
  }
  function saveDb() { fs.writeFileSync(DB_PATH, Buffer.from(db.export())); }
  global.saveDb = saveDb;
  function run(sql, p=[]) { db.run(sql,p); saveDb(); }
  global.dbRun = run;
  function all(sql, p=[]) { const s=db.prepare(sql); s.bind(p); const r=[]; while(s.step()) r.push(s.getAsObject()); s.free(); return r; }
  global.dbAll = all;
  function get(sql, p=[]) { return all(sql,p)[0]||null; }
  global.dbGet = get;
  function insert(sql, p=[]) { db.run(sql,p); const r=get('SELECT last_insert_rowid() as id'); saveDb(); return r.id; }
  global.dbInsert = insert;

  db.run(`CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, category TEXT, price REAL, old_price REAL, badge TEXT, rating REAL DEFAULT 0, reviews INTEGER DEFAULT 0, description TEXT, in_stock INTEGER DEFAULT 1)`);
  db.run(`CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, guest_email TEXT, status TEXT DEFAULT 'pending', total REAL, items TEXT, created_at TEXT DEFAULT (datetime('now')))`);
  db.run(`CREATE TABLE IF NOT EXISTS newsletter_subscribers (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, created_at TEXT DEFAULT (datetime('now')))`);
  db.run(`CREATE TABLE IF NOT EXISTS contact_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, first_name TEXT, last_name TEXT, email TEXT, subject TEXT, message TEXT, created_at TEXT DEFAULT (datetime('now')))`);
  saveDb();

  const count = get('SELECT COUNT(*) as c FROM products').c;
  if (count === 0) {
    const products = [
      ["DD Air One","running",189,null,"new",4.9,312,"Engineered for elite performance with our proprietary AirFlex sole."],
      ["DD Velo Pro","running",149,199,"sale",4.7,189,"Built for the long haul. Dual-density foam midsole."],
      ["Urban Drift Low","casual",119,null,"hot",4.8,542,"Where street meets sophistication. Premium leather upper."],
      ["Nocturne Chelsea","luxury",349,null,null,5.0,88,"Italian full-grain leather Chelsea boot. Handcrafted."],
      ["Phantom X-3","limited",599,null,"limited",4.9,47,"Only 500 pairs worldwide. Artist collaboration edition."],
      ["Meridian Slip-On","casual",89,110,"sale",4.6,228,"Effortless everyday comfort. Stretch-knit upper."],
      ["DD Trail XT","running",219,null,"new",4.8,156,"Conquer any terrain. Vibram® outsole, waterproof."],
      ["Velvet Monaco","luxury",479,null,null,4.9,62,"Opulent velvet upper with gold-plated hardware."]
    ];
    products.forEach(p => insert('INSERT INTO products (name,category,price,old_price,badge,rating,reviews,description) VALUES (?,?,?,?,?,?,?,?)', p));
    console.log('✅ Seeded 8 products');
  }
}

// API Routes
app.get('/api/health', (req,res) => res.json({status:'OK',time:new Date()}));

app.get('/api/products', (req,res) => {
  const {category, q} = req.query;
  let sql = 'SELECT * FROM products WHERE 1=1';
  const p = [];
  if (category && category !== 'all') { sql += ' AND category=?'; p.push(category); }
  if (q) { sql += ' AND (name LIKE ? OR description LIKE ?)'; p.push(`%${q}%`,`%${q}%`); }
  res.json(global.dbAll(sql, p));
});

app.post('/api/orders', (req,res) => {
  const {items, guest_email} = req.body;
  if (!items?.length) return res.status(400).json({error:'No items'});
  const total = items.reduce((s,i) => s + i.price * i.qty, 0);
  const id = global.dbInsert('INSERT INTO orders (guest_email,total,items) VALUES (?,?,?)',
    [guest_email||'guest', total, JSON.stringify(items)]);
  res.status(201).json({order_id:id, total, message:'Order placed!'});
});

app.post('/api/newsletter', (req,res) => {
  try {
    global.dbInsert('INSERT INTO newsletter_subscribers (email) VALUES (?)', [req.body.email]);
    res.json({message:'Subscribed!'});
  } catch { res.status(409).json({error:'Already subscribed'}); }
});

app.post('/api/contact', (req,res) => {
  const {first_name,last_name,email,subject,message} = req.body;
  global.dbInsert('INSERT INTO contact_messages VALUES (null,?,?,?,?,?,datetime("now"))',
    [first_name,last_name,email,subject,message]);
  res.json({message:'Message received!'});
});

// Catch-all: serve the HTML
app.get('*', (req,res) => res.sendFile(path.join(__dirname, 'designer_deck.html')));

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`\n  ✅ Designer Deck running at http://localhost:${PORT}\n`);
  });
});