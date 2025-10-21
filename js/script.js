// ============================
// 🧭 SPA Simples (Single Page Application)
// ============================
const links = document.querySelectorAll("a[data-link]");
const mainContent = document.querySelector("#app");

links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.getAttribute("href");
    carregarPagina(page);
  });
});

function carregarPagina(pagina) {
  fetch(pagina)
    .then(response => response.text())
    .then(data => {
      mainContent.innerHTML = data;
    })
    .catch(err => console.error("Erro ao carregar página:", err));
}

// ============================
// 📱 Menu Mobile
// ============================
const menuToggle = document.getElementById('menu-toggle');
const menu = document.querySelector('.menu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('show');
  });
}

// ============================
// 📝 Validação de Formulário
// ============================
const form = document.getElementById('form-voluntario');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    form.querySelectorAll('input[required]').forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('erro');
        valido = false;
      } else {
        input.classList.remove('erro');
      }
    });

    if (valido) {
      alert('✅ Cadastro enviado com sucesso!');
      form.reset();
      localStorage.removeItem('formVoluntario');
    } else {
      alert('⚠️ Por favor, preencha todos os campos obrigatórios.');
    }
  });
}

// ============================
// 💾 Armazenamento Local (Local Storage)
// ============================
if (form) {
  form.addEventListener('input', () => {
    const dados = {};
    form.querySelectorAll('input').forEach(input => {
      dados[input.name] = input.value;
    });
    localStorage.setItem('formVoluntario', JSON.stringify(dados));
  });

  const dadosSalvos = JSON.parse(localStorage.getItem('formVoluntario'));
  if (dadosSalvos) {
    Object.keys(dadosSalvos).forEach(name => {
      const campo = form.querySelector(`[name="${name}"]`);
      if (campo) campo.value = dadosSalvos[name];
    });
  }
}

