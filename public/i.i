<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Gestor de Retos</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="app">
    <header class="app-header">
      <div class="header-content">
        <h1>Gestor de Retos</h1>
        <p class="subtitle">Crea, filtra y organiza tus retos con un diseño claro y minimalista.</p>
      </div>
    </header>

    <main class="container">
      <!-- Filtros -->
      <section class="card">
        <h2 class="card-title">Filtros</h2>
        <form id="filtros" class="grid grid-4 gap-12">
          <label class="field">
            <span class="label">Buscar</span>
            <input class="input" name="q" placeholder="Buscar por texto..." />
          </label>
          <label class="field">
            <span class="label">Categoría</span>
            <input class="input" name="categoria" placeholder="Categoría" />
          </label>
          <label class="field">
            <span class="label">Dificultad</span>
            <select class="select" name="dificultad">
              <option value="">Todas</option>
              <option>bajo</option>
              <option>medio</option>
              <option>alto</option>
            </select>
          </label>
          <label class="field">
            <span class="label">Estado</span>
            <select class="select" name="estado">
              <option value="">Todos</option>
              <option>pendiente</option>
              <option>en_progreso</option>
              <option>completado</option>
            </select>
          </label>
          <div class="actions col-span-4">
            <button class="btn btn-primary" type="submit">Aplicar filtros</button>
            <button class="btn btn-ghost" type="reset">Limpiar</button>
          </div>
        </form>
      </section>

      <!-- Crear -->
      <section class="card">
        <h2 class="card-title">Crear reto</h2>
        <form id="form-crear" class="grid grid-4 gap-12">
          <label class="field">
            <span class="label">Título</span>
            <input class="input" name="titulo" placeholder="Título" required />
          </label>
          <label class="field">
            <span class="label">Categoría</span>
            <input class="input" name="categoria" placeholder="Categoría" required />
          </label>
          <label class="field">
            <span class="label">Dificultad</span>
            <select class="select" name="dificultad" required>
              <option value="">Selecciona</option>
              <option>bajo</option>
              <option>medio</option>
              <option>alto</option>
            </select>
          </label>
          <label class="field">
            <span class="label">Descripción</span>
            <input class="input" name="descripcion" placeholder="Descripción" />
          </label>
          <div class="actions col-span-4">
            <button class="btn btn-success" type="submit">Crear reto</button>
          </div>
        </form>
      </section>

      <!-- Listado -->
      <section class="card">
        <h2 class="card-title">Listado</h2>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Categoría</th>
                <th>Dificultad</th>
                <th>Estado</th>
                <th style="width: 160px;">Acciones</th>
              </tr>
            </thead>
            <tbody id="tbody">
              <!-- Filas generadas por JS -->
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <footer class="app-footer">
      <p>Hecho con cuidado y simplicidad.</p>
    </footer>
  </div>
</body>
</html>