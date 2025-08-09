const API = '/api/retos';
const $tbody = document.getElementById('tbody');
const $formCrear = document.getElementById('form-crear');
const $filtros = document.getElementById('filtros');

async function listar(params = {}) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
  const res = await fetch(`${API}?${qs.toString()}`);
  const data = await res.json();
  render(data);
}

function render(rows) {
  $tbody.innerHTML = rows.map(r => `
    <tr data-id="${r.id}">
      <td>${escapeHtml(r.titulo)}</td>
      <td>${escapeHtml(r.categoria)}</td>
      <td class="text-capitalize">${r.dificultad}</td>
      <td>
        <select class="form-select form-select-sm estado">
          ${['pendiente','en_progreso','completado'].map(e =>
            `<option ${e===r.estado?'selected':''}>${e}</option>`
          ).join('')}
        </select>
      </td>
      <td>
        <button class="btn btn-sm btn-outline-primary guardar">Guardar</button>
        <button class="btn btn-sm btn-outline-danger eliminar">Eliminar</button>
      </td>
    </tr>
  `).join('');
}

function escapeHtml(s='') {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

$formCrear.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData($formCrear);
  const body = Object.fromEntries(fd.entries());
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) return alert('Error al crear');
  $formCrear.reset();
  listar(Object.fromEntries(new FormData($filtros).entries()));
});

$filtros.addEventListener('submit', (e) => {
  e.preventDefault();
  listar(Object.fromEntries(new FormData($filtros).entries()));
});

$tbody.addEventListener('click', async (e) => {
  const tr = e.target.closest('tr');
  if (!tr) return;
  const id = tr.dataset.id;

  if (e.target.classList.contains('eliminar')) {
    if (!confirm('¿Eliminar este reto?')) return;
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) return alert('Error al eliminar');
    tr.remove();
  }

  if (e.target.classList.contains('guardar')) {
    const estado = tr.querySelector('select.estado').value;
    const res = await fetch(`${API}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado }),
    });
    if (!res.ok) return alert('Error al actualizar');
  }
});

// Carga inicial
listar();