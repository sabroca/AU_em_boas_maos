// Navegação dos capítulos: os conteúdos ficam escritos diretamente em capitulos.html.
// Não há salvamento automático nem editor local. Para publicar no GitHub Pages,
// basta enviar os arquivos e as imagens junto com o projeto.

const chapterButtons = document.querySelectorAll(".chapter-button");
const chapterPanels = document.querySelectorAll(".chapter-panel");

chapterButtons.forEach(button => {
  button.addEventListener("click", () => {
    chapterButtons.forEach(item => item.classList.remove("active"));
    chapterPanels.forEach(panel => panel.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.chapter)?.classList.add("active");
  });
});

// Alternância entre prints completos dos perfis de cada rede.
const socialTabs = document.querySelectorAll(".social-tab");
const socialProfiles = document.querySelectorAll(".social-profile");
socialTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const network = tab.dataset.network;
    socialTabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    socialProfiles.forEach(profile => {
      profile.hidden = profile.dataset.network !== network;
    });
  });
});
