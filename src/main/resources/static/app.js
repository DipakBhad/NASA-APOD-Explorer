async function fetchJson(path) {
  const res = await fetch(path);
  if (!res.ok) {
    throw new Error('Network error: ' + res.status);
  }
  return res.json();
}

async function loadToday() {
  try {
    const data = await fetchJson('/api/apod/today');
    renderToday(data);
  } catch (e) {
    document.getElementById('today-title').textContent = 'Failed to load today';
    document.getElementById('today-explanation').textContent = e.message;
    console.error(e);
  }
}

function renderToday(data) {
  document.getElementById('today-title').textContent = data.title || 'No title';
  document.getElementById('today-date').textContent = data.date || '';
  const media = document.getElementById('today-media');
  media.innerHTML = '';
  if (data.media_type === 'video') {
    media.innerHTML = `<div class="ratio ratio-16x9"><iframe src="${data.url}" allowfullscreen></iframe></div>`;
  } else {
    media.innerHTML = `<img src="${data.hdurl || data.url}" alt="${data.title}">`;
  }
  document.getElementById('today-explanation').textContent = data.explanation || '';
}

document.getElementById('btnFetch').addEventListener('click', async () => {
  const date = document.getElementById('datePicker').value;
  if (!date) return alert('Pick a date');
  try {
    const data = await fetchJson(`/api/apod/date?date=${date}`);
    renderDateResult(data);
  } catch (e) {
    document.getElementById('dateResult').innerHTML = `<div class="text-danger">Failed: ${e.message}</div>`;
  }
});

function renderDateResult(data) {
  const el = document.getElementById('dateResult');
  el.innerHTML = `
    <h5>${data.title}</h5>
    <p class="text-muted">${data.date}</p>
    ${data.media_type === 'video' ? `<div class="ratio ratio-16x9"><iframe src="${data.url}" allowfullscreen></iframe></div>` : `<img src="${data.hdurl || data.url}" class="img-fluid" />`}
    <p class="mt-2">${data.explanation}</p>
  `;
}

// Gallery
document.getElementById('btnRecent').addEventListener('click', async () => {
  const count = parseInt(document.getElementById('recentCount').value || '8', 10);
  await loadRecent(count);
});

async function loadRecent(count = 8) {
  try {
    const items = await fetchJson(`/api/apod/recent?count=${count}`);
    renderGallery(items);
  } catch (e) {
    document.getElementById('gallery').innerHTML = `<div class="text-danger">Failed: ${e.message}</div>`;
  }
}

function renderGallery(items) {
  const container = document.getElementById('gallery');
  container.innerHTML = '';
  items.forEach(item => {
    const col = document.createElement('div');
    col.className = 'col-6 mb-2';
    col.innerHTML = `
      <div class="gallery-item card p-1 bg-dark border-0" data-date="${item.date}">
        ${item.media_type === 'image' ? `<img class="thumb-img" src="${item.url}" alt="${item.title}">` : `<div class="thumb-img d-flex align-items-center justify-content-center bg-black text-white">VIDEO</div>`}
        <div class="mt-1 small text-muted">${item.date}</div>
        <div class="small">${item.title}</div>
      </div>
    `;
    col.querySelector('.gallery-item').addEventListener('click', () => {
      renderToday(item);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    container.appendChild(col);
  });
}

// initial load
loadToday();
loadRecent(8);
