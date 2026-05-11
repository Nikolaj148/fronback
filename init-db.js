const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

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

const init = () => {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS archetypes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      focus TEXT NOT NULL
    )`);

    db.get('SELECT COUNT(*) as count FROM archetypes', (err, row) => {
      if (err) {
        console.error('Błąd podczas zliczania rekordów:', err.message);
        return;
      }

      if (!row || row.count === 0) {
        const stmt = db.prepare('INSERT INTO archetypes (name, tagline, description, focus) VALUES (?, ?, ?, ?)');
        sampleRecords.forEach(item => {
          stmt.run(item.name, item.tagline, item.description, item.focus);
        });
        stmt.finalize(() => {
          console.log('Baza danych została zainicjalizowana.');
          db.close();
        });
      } else {
        console.log('Baza danych już zawiera dane.');
        db.close();
      }
    });
  });
};

init();
