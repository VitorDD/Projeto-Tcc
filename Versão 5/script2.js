// =======================
// SIDEBARS
// =======================

const sidebar = document.getElementById('sidebar');
const toggleLeft = document.getElementById('toggle-btn-esquerda');
toggleLeft.addEventListener('click', () => {
  sidebar.classList.toggle('minimized');
  document.body.classList.toggle('sidebar-left-minimized');

  const icon = toggleLeft.querySelector('i');
  icon.classList.toggle('fa-chevron-left');
  icon.classList.toggle('fa-chevron-right');
});

const sidebarR = document.getElementById('sidebar-direita');
const toggleRight = document.getElementById('toggle-btn-direita');
toggleRight.addEventListener('click', () => {
  sidebarR.classList.toggle('minimized');
  document.body.classList.toggle('sidebar-right-minimized');

  const icon = toggleRight.querySelector('i');
  icon.classList.toggle('fa-chevron-right');
  icon.classList.toggle('fa-chevron-left');
});

// =======================
// EDITAR PERFIL
// =======================

const editBtn = document.getElementById('editBtn');
const editPanel = document.getElementById('editPanel');
const closeEdit = document.getElementById('closeEdit');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

editBtn.addEventListener('click', () => editPanel.style.display = 'block');
closeEdit.addEventListener('click', () => editPanel.style.display = 'none');
cancelBtn.addEventListener('click', () => editPanel.style.display = 'none');

saveBtn.addEventListener('click', () => {
  const name = document.getElementById('inputName').value.trim();
  const role = document.getElementById('inputRole').value.trim();
  const bio = document.getElementById('inputBio').value.trim();

  if (name) document.getElementById('profileName').textContent = name;
  if (role) document.getElementById('profileRole').textContent = role;
  if (bio) document.getElementById('profileBio').textContent = bio;

  editPanel.style.display = 'none';
});

// =======================
// PROGRESSO LOCAL (visual)
// =======================

function atualizarBarras({ artigos, videos, testes }) {
  document.getElementById("progressArtigos").style.width = artigos + "%";
  document.getElementById("progressVideos").style.width = videos + "%";
  document.getElementById("progressTestes").style.width = testes + "%";

  document.getElementById("percentArtigos").textContent = artigos + "%";
  document.getElementById("percentVideos").textContent = videos + "%";
  document.getElementById("percentTestes").textContent = testes + "%";
}

// =======================
// PROGRESSO VIA BACKEND
// =======================

async function carregarProgresso(usuario) {
  try {
    const resp = await fetch(`http://localhost:3000/progresso/${usuario}`);
    const data = await resp.json();

    if (!data) {
      atualizarBarras({ artigos: 0, videos: 0, testes: 0 });
    } else {
      atualizarBarras(data);
    }
  } catch (err) {
    console.error("Erro ao carregar progresso:", err);
  }
}

async function salvarProgresso(usuario, artigos, videos, testes) {
  await fetch("http://localhost:3000/progresso", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, artigos, videos, testes })
  });
}

// =======================
// EXEMPLO DE TESTE AUTOMÁTICO
// =======================

document.addEventListener("DOMContentLoaded", () => {
  const usuario = "MuriloZ";

  // Carrega progresso salvo no BD
  carregarProgresso(usuario);

  // Botão para testar atualização
  const btn = document.createElement("button");
  btn.textContent = "Adicionar 10% aos artigos";
  btn.className = "btn btn-primary";
  btn.style.marginTop = "20px";
  document.querySelector(".progress-section").appendChild(btn);

  btn.addEventListener("click", async () => {
    const atual = parseInt(document.getElementById("percentArtigos").textContent) || 0;
    const novoArtigos = Math.min(atual + 10, 100);
    const videos = parseInt(document.getElementById("percentVideos").textContent) || 0;
    const testes = parseInt(document.getElementById("percentTestes").textContent) || 0;

    await salvarProgresso(usuario, novoArtigos, videos, testes);
    carregarProgresso(usuario);
  });
});
