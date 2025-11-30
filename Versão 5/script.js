// Garante que o DOM já foi carregado
document.addEventListener('DOMContentLoaded', () => {

// --- Seleções ---
const leftBtn = document.getElementById('toggle-btn-esquerda');
const rightBtn = document.getElementById('toggle-btn-direita');
const leftSidebar = document.getElementById('sidebar');
const rightSidebar = document.getElementById('sidebar-direita');

// Função para alternar sidebar esquerda e trocar ícone
const toggleSidebarEsquerda = () => {
if (!leftSidebar) return;
leftSidebar.classList.toggle('minimized');

if (leftBtn) {
    const icon = leftBtn.querySelector('i');
    if (icon) {
    if (icon.classList.contains('fa-chevron-left')) {
        icon.classList.remove('fa-chevron-left');
        icon.classList.add('fa-chevron-right');
    } else {
        icon.classList.remove('fa-chevron-right');
        icon.classList.add('fa-chevron-left');
    }
    }
}
};

// Função para alternar sidebar direita e trocar ícone
const toggleSidebarDireita = () => {
if (!rightSidebar) return;
rightSidebar.classList.toggle('minimized');

if (rightBtn) {
    const icon = rightBtn.querySelector('i');
    if (icon) {
    if (icon.classList.contains('fa-chevron-right')) {
        icon.classList.remove('fa-chevron-right');
        icon.classList.add('fa-chevron-left');
    } else {
        icon.classList.remove('fa-chevron-left');
        icon.classList.add('fa-chevron-right');
    }
    }
}
};

// Adiciona event listeners apenas se os botões existirem
if (leftBtn) leftBtn.addEventListener('click', toggleSidebarEsquerda);
if (rightBtn) rightBtn.addEventListener('click', toggleSidebarDireita);

// --- Lógica do Quiz ---
const submitBtn = document.getElementById("submit");

if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    let score = 0;

    // Respostas corretas do quiz
    const answers = {
      q1: "b", // Phishing
      q2: "b", // Senha mais segura
      q3: "a", // 2FA
      q4: "a", // Sinal claro de phishing
      q5: "b", // Ransomware
      q6: "a", // DDoS
      q7: "b", // Wi-Fi público seguro
      q8: "a"  // Cadeado SSL
    };

    const totalQuestions = Object.keys(answers).length;

    // Verifica cada questão
    for (let q in answers) {
      const selected = document.querySelector(`input[name="${q}"]:checked`);
      if (selected && selected.value === answers[q]) {
        score++;
      }
    }

    // Exibe resultado
    const result = document.getElementById("result");
    if (result) {
      result.textContent = `Você acertou ${score} de ${totalQuestions} perguntas.`;

      // Cor do resultado baseada no desempenho
      const percentage = (score / totalQuestions) * 100;
      if (percentage >= 80) {
        result.style.color = "green";
      } else if (percentage >= 50) {
        result.style.color = "orange";
      } else {
        result.style.color = "red";
      }

    // SALVA NO BANCO DE DADOS AQUI
    salvarDesempenho("murilo", score);
    }
  });
}


});

// --- Função para salvar desempenho no backend ---
function salvarDesempenho(usuario, pontuacao) {
  fetch("http://localhost:3000/salvar-desempenho", {
      method: "POST",
      headers: {
          "Content-Type": "application/json"
      },
      body: JSON.stringify({
          usuario: usuario,
          pontuacao: pontuacao
      })
  })
  .then(r => r.json())
  .then(data => {
      console.log("Desempenho salvo:", data);
  })
  .catch(err => console.error("Erro ao salvar desempenho:", err));
}
