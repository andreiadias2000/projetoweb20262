/* NovaBreeze — interações demonstrativas do front-end */
document.addEventListener("DOMContentLoaded", () => {
  // Fotos externas: se o servidor falhar, preserva a caixa e oferece a fonte.
  document.querySelectorAll("img[data-photo-source]").forEach(img => {
    const showFallback = () => {
      if (!img.isConnected) return;
      const fallback = document.createElement("div");
      fallback.className = "foto-externa-falha";
      const label = document.createElement("span");
      label.textContent = img.alt;
      const link = document.createElement("a");
      link.href = img.dataset.photoSource;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ver foto no Pexels";
      fallback.append(label, link);
      img.replaceWith(fallback);
    };
    img.addEventListener("error", showFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

  // Menu mobile
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#topo nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");

    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");

    }));
  }

  // Alternância entre login e cadastro
  const tabs = document.querySelectorAll("[data-login-tab]");
  const signin = document.querySelector("#signin-form");
  const signup = document.querySelector("#signup-form");
  const profile = document.querySelector("#profile-panel");
  let activeUser = null;

  function showTab(tabName) {
    if (!signin || !signup) return;
    signin.hidden = tabName !== "signin";
    signup.hidden = tabName !== "signup";
    tabs.forEach(tab => {
      const active = tab.dataset.loginTab === tabName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }
  tabs.forEach(tab => tab.addEventListener("click", () => showTab(tab.dataset.loginTab)));

  function enterDemo(name) {
    activeUser = name;
    signin.hidden = true;
    signup.hidden = true;
    tabs.forEach(tab => tab.hidden = true);
    profile.hidden = false;
    document.querySelector("#profile-name").textContent = name;
  }
  if (signin) signin.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.querySelector("#signin-email").value.trim();
    const name = email.split("@")[0].replace(/[._-]/g, " ");
    enterDemo(name || "Cliente");
  });
  if (signup) signup.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#signup-name").value.trim().split(" ")[0];
    enterDemo(name || "Cliente");
  });
  const logout = document.querySelector("#logout-button");
  if (logout) logout.addEventListener("click", () => {
    activeUser = null;
    profile.hidden = true;
    tabs.forEach(tab => tab.hidden = false);
    signin.reset();
    signup.reset();
    showTab("signin");
  });

  // Avaliações: adiciona comentários à lista atual, sem persistência/servidor
  const reviewForm = document.querySelector("#review-form");
  const reviewList = document.querySelector("#review-list");
  if (reviewForm && reviewList) {
    reviewForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.querySelector("#review-name").value.trim();
      const rating = Number(document.querySelector("#review-rating").value);
      const comment = document.querySelector("#review-comment").value.trim();
      if (!name || !comment || rating < 1 || rating > 5) return;
      const card = document.createElement("article");
      card.className = "review-card";
      const top = document.createElement("div");
      top.className = "review-card-top";
      const author = document.createElement("strong");
      author.textContent = name;
      const stars = document.createElement("span");
      stars.className = "stars";
      stars.textContent = "★".repeat(rating) + "☆".repeat(5-rating);
      const meta = document.createElement("small");
      meta.innerHTML = '<i class="bi bi-chat-square-text"></i> Avaliação enviada agora';
      const body = document.createElement("p");
      body.textContent = comment;
      top.append(author, stars);
      card.append(top, meta, body);
      reviewList.prepend(card);
      reviewForm.reset();
      const note = reviewForm.querySelector(".form-note");
      note.textContent = "Sua avaliação foi adicionada à demonstração desta página.";
    });
  }

  // Atualiza a faixa de preço exibida sem prometer filtragem de backend.
  const priceRange = document.querySelector("#faixa-preco");
  if (priceRange) {
    const priceLabel = document.querySelector('label[for="faixa-preco"]');
    const money = new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL"});
    priceRange.addEventListener("input", () => {
      priceLabel.textContent = `Até ${money.format(Number(priceRange.value))}`;
    });
  }
});
