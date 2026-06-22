const grid = document.querySelector("#cases-grid");

const fieldLabels = [
  ["diagnostico", "Diagnóstico"],
  ["processo", "Processo"],
  ["resultado", "Resultado"]
];

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function formatCategory(value) {
  return String(value ?? "")
    .split(" ")
    .map(word => word ? word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1) : "")
    .join(" ");
}

function renderProject(project, index, total) {
  const title = escapeHTML(project.titulo);
  const client = escapeHTML(project.cliente);
  const categoryLabel = escapeHTML(formatCategory(project.categoria));
  const image = escapeHTML(project.imagem);
  const number = `${padNumber(index + 1)} / ${padNumber(total)}`;

  const flow = fieldLabels.map(([key, label]) => `
    <div>
      <dt>${label}</dt>
      <dd>${escapeHTML(project[key])}</dd>
    </div>
  `).join("");

  return `
    <article class="case-card">
      <figure class="case-media">
        <span class="case-tag">${categoryLabel}</span>
        <img src="${image}" alt="Imagem do projeto ${title}" loading="lazy">
        <figcaption class="case-number">${number}</figcaption>
      </figure>
      <div class="case-content">
        <h3 class="case-title">${title}</h3>
        <p class="case-client">${client}</p>
        <dl class="case-flow">${flow}</dl>
      </div>
    </article>
  `;
}

function renderProjects(projects) {
  if (!Array.isArray(projects) || projects.length === 0) {
    grid.innerHTML = '<p class="error-copy">Nenhum projeto encontrado em projetos.json.</p>';
    return;
  }

  grid.innerHTML = projects
    .map((project, index) => renderProject(project, index, projects.length))
    .join("");
}

async function loadProjects() {
  try {
    const response = await fetch("projetos.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const projects = await response.json();
    renderProjects(projects);
  } catch (error) {
    grid.innerHTML = '<p class="error-copy">Não foi possível carregar projetos.json. Rode a pasta em um servidor estático local ou publique em uma hospedagem estática.</p>';
    console.error("Erro ao carregar projetos:", error);
  }
}

loadProjects();
