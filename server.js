const path = require('path');
const fs = require('fs');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'archetypes.db');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new sqlite3.Database(DB_PATH, err => {
  if (err) {
    console.error('Błąd połączenia z bazą danych:', err.message);
    process.exit(1);
  }
});

app.use(express.json());
app.use(express.static(path.join(__dirname)));

const initStatements = [
  `CREATE TABLE IF NOT EXISTS archetypes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    focus TEXT NOT NULL
  )`,
];

const sampleRecords = [
  { name: 'Wojownik', tagline: 'Tarcza kontrataku', description: 'Niezłomny i odporny, mistrz w walce bliskiego zasięgu.', focus: 'Bronie i zbroja' },
  { name: 'Mag', tagline: 'Władca zaklęć', description: 'Kieruje energią magiczną, by zmieniać bieg wydarzeń jednym gestem.', focus: 'Zaklęcia i logika' },
  { name: 'Łotrzyk', tagline: 'Cień w nocy', description: 'Porusza się niezauważony, uderza z zaskoczenia i unika zagrożeń.', focus: 'Skrytobójstwo i spryt' },
  { name: 'Druid', tagline: 'Głos natury', description: 'Czerpie siłę z przyrody i przemienia się, by chronić równowagę.', focus: 'Zwierzęta i żywioły' },
  { name: 'Kapłan', tagline: 'Strażnik wierzeń', description: 'Leczy sojuszników i odpycha zło dzięki boskiej mocy.', focus: 'Wsparcie i rytuały' },
  { name: 'Łowca', tagline: 'Oko snajpera', description: 'Znajduje cele z daleka i kontroluje pola bitew.', focus: 'Taktyka i pułapki' },
  { name: 'Paladyn', tagline: 'Święty zaklinacz', description: 'Prowadzi swoje życie zgodnie z przysięgą i broni słabszych.', focus: 'Ochrona i aura' },
  { name: 'Bard', tagline: 'Dźwięczna intryga', description: 'Wzmacnia sojuszników muzyką i dezinformuje wrogów.', focus: 'Inspiracja i manipulacja' },
  { name: 'Czarodziej', tagline: 'Arkaniczny strateg', description: 'Uczy się tajemnic i kontroluje wielkie moce.', focus: 'Rytuały i wiedza' },
  { name: 'Mnich', tagline: 'Ciało jako broń', description: 'Łączy dyscyplinę i ruch, by zdominować każdego przeciwnika.', focus: 'Zwinność i energia' },
];

function seedDatabase() {
  db.get('SELECT COUNT(*) as count FROM archetypes', (err, row) => {
    if (err) {
      console.error('Błąd podczas zliczania rekordów:', err.message);
      return;
    }

    if (!row || row.count === 0) {
      const insertStmt = db.prepare('INSERT INTO archetypes (name, tagline, description, focus) VALUES (?, ?, ?, ?)');
      sampleRecords.forEach(item => {
        insertStmt.run(item.name, item.tagline, item.description, item.focus);
      });
      insertStmt.finalize();
      console.log('Baza danych została zainicjalizowana z przykładowymi archetypami.');
    }
  });
}

app.get('/api/archetypes', (req, res) => {
  db.all('SELECT id, name, tagline, description, focus FROM archetypes', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Nie udało się pobrać danych.' });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/archetypes', (req, res) => {
  const { name, tagline, description, focus } = req.body;

  if (!name || !tagline || !description || !focus) {
    return res.status(400).json({ error: 'Wszystkie pola są wymagane.' });
  }

  const insertStmt = db.prepare('INSERT INTO archetypes (name, tagline, description, focus) VALUES (?, ?, ?, ?)');
  insertStmt.run(name, tagline, description, focus, function (err) {
    if (err) {
      res.status(500).json({ error: 'Nie udało się zapisać archetypu.' });
      return;
    }

    res.status(201).json({
      id: this.lastID,
      name,
      tagline,
      description,
      focus,
    });
  });
  insertStmt.finalize();
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dnd.html'));
});

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'Nie znaleziono endpointu.' });
  } else {
    res.sendFile(path.join(__dirname, 'dnd.html'));
  }
});

db.serialize(() => {
  initStatements.forEach(statement => db.run(statement));
  seedDatabase();
});

app.listen(PORT, () => {
  console.log(`Serwer działa na http://localhost:${PORT}`);
});