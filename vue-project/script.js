const result = document.querySelector('#result');

fetch('/data/student.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Помилка HTTP');
    }
    return response.json();
  })
  .then(student => {
    result.textContent = `${student.name} — ${student.group}`;
  })
  .catch(() => {
    result.textContent = 'Не вдалося завантажити дані';
  });