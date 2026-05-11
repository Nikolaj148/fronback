const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
const archetypeGrid = document.querySelector('.archetype-grid');
const statusMessage = document.querySelector('.api-status');
const form = document.querySelector('#character-form');
const formStatus = document.querySelector('.form-status');

const classTaglines = {
  Wojownik: 'Tarcza kontrataku',
  Mag: 'Władca zaklęć',
  Łotrzyk: 'Cień w nocy',
  Druid: 'Głos natury',
  Kapłan: 'Strażnik wierzeń',
  Łowca: 'Oko snajpera',
  Paladyn: 'Święty zaklinacz',
  Bard: 'Dźwięczna intryga',
  Czarodziej: 'Arkaniczny strateg',
  Mnich: 'Ciało jako broń',
};

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList.classList.toggle('open');
});

navList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('click', event => {
  if (!event.target.closest('nav') && navList.classList.contains('open')) {
    navList.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

function renderArchetypes(data) {
  const cards = data.map(item => `
    <article class="archetype-card">
      <header>
        <div>
          <p class="label">${item.tagline}</p>
          <h3>${item.name}</h3>
        </div>
        <span aria-hidden="true">✨</span>
      </header>
      <p>${item.description}</p>
      <p><strong>Specjalizacja:</strong> ${item.focus}</p>
    </article>
  `);

  archetypeGrid.innerHTML = cards.join('');
}

function showStatus(message, type = 'info') {
  if (!statusMessage) return;

  statusMessage.textContent = message;
  statusMessage.className = type === 'error' ? 'api-status error' : 'api-status';
}

function showFormStatus(message, type = 'success') {
  if (!formStatus) return;

  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
}

function loadArchetypes() {
  fetch('/api/archetypes')
    .then(response => {
      if (!response.ok) {
        throw new Error('Błąd serwera');
      }
      return response.json();
    })
    .then(data => {
      renderArchetypes(data);
      showStatus('Dostępne archetypy załadowane.');
    })
    .catch(() => {
      archetypeGrid.innerHTML = '<p class="api-error">Nie udało się pobrać danych. Upewnij się, że serwer działa.</p>';
      showStatus('Brak połączenia z API.', 'error');
    });
}

function validateForm(data) {
  return data.name && data.name.trim().length > 0
    && data.tagline && data.description && data.description.trim().length > 0
    && data.focus;
}

function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.querySelector('#character-name').value.trim();
  const characterClass = document.querySelector('#character-class').value;
  const description = document.querySelector('#character-background').value.trim();

  const formData = {
    name,
    tagline: classTaglines[characterClass] || 'Nowy archetyp',
    description,
    focus: characterClass || 'Nieznana ścieżka',
  };

  if (!validateForm(formData)) {
    showFormStatus('Proszę wypełnić wszystkie wymagane pola.', 'error');
    return;
  }

  fetch('/api/archetypes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
    .then(response => response.json().then(body => ({ ok: response.ok, body })))
    .then(result => {
      if (!result.ok) {
        throw new Error(result.body.error || 'Błąd zapisu');
      }

      showFormStatus('Postać została zapisana. Archetyp został dodany.', 'success');
      form.reset();
      loadArchetypes();
    })
    .catch(() => {
      showFormStatus('Nie udało się zapisać postaci. Spróbuj później.', 'error');
    });
}

window.addEventListener('DOMContentLoaded', () => {
  loadArchetypes();

  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
});