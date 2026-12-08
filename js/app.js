/* interações sem backend. */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
    const formatPrice = cents => money.format(cents / 100);
    const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const STORAGE = 'novabreeze-v4-';

    function load(key, fallback) {
        try {
            const raw = localStorage.getItem(STORAGE + key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    }

    function save(key, value) {
        try {
            localStorage.setItem(STORAGE + key, JSON.stringify(value));
        } catch {
            
        }
    }

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function icon(name) {
        const node = element('i', `bi bi-${name}`);
        node.setAttribute('aria-hidden', 'true');
        return node;
    }

    function button(text, action, id, label = text, variant = 'outline-primary') {
        const node = element('button', `btn btn-${variant}`, text);
        node.type = 'button';
        node.dataset[action] = id;
        node.setAttribute('aria-label', label);
        return node;
    }
_____________________________________________________________________
    // 1. Catálogo:

    const grid = $('#catalog-grid');
    const cards = $$('.product-card', grid);
    const products = new Map(cards.map((card, index) => {
        const data = card.dataset;
        return [data.product, {
            id: data.product,
            name: data.name,
            price: Number(data.price),
            category: data.category,
            material: data.material,
            description: $('.product-description', card).textContent.trim(),
            photo: $('img', card).cloneNode(true),
            card: card.cloneNode(true),
            index
        }];
    }));
    const materialLabels = { aluminio: 'Alumínio', cumaru: 'Madeira Cumaru', corda: 'Corda náutica / tela sling', outros: 'Outros materiais' };
    const storedFavorites = load('favorites', []);
    let favorites = Array.isArray(storedFavorites) ? [...new Set(storedFavorites.filter(id => products.has(id)))] : [];
    const rawCart = load('cart', {});
    let cart = {};
    if (rawCart && typeof rawCart === 'object') {
        Object.entries(rawCart).forEach(([id, qty]) => {
            if (products.has(id) && Number.isInteger(qty) && qty > 0 && qty <= 20) cart[id] = qty;
        });
    }
    const rawReviews = load('reviews', {});
    const reviews = rawReviews && typeof rawReviews === 'object' && !Array.isArray(rawReviews) ? rawReviews : {};
    let activeProduct = null;
    let profile = null;
    let search = '';
___________________________________________________________________________________________
    // 2. Componentes Bootstrap: Collapse, Carousel, Modal, Toast, Tab e Accordion.

    const nav = $('#menu-principal');
    const navCollapse = bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false });
    $$('a', nav).forEach(link => link.addEventListener('click', () => {
        if (window.innerWidth < 992) navCollapse.hide();
    }));
    const carousel = bootstrap.Carousel.getOrCreateInstance($('#banner-principal'), { interval: 6500, ride: false });
    let playing = false;
    $('#carousel-play').addEventListener('click', () => {
        playing = !playing;
        if (playing) carousel.cycle();
        else carousel.pause();
        $('#carousel-play').setAttribute('aria-pressed', String(playing));
        $('#carousel-play').replaceChildren(icon(playing ? 'pause-fill' : 'play-fill'), document.createTextNode(playing ? ' Pausar carrossel' : ' Reproduzir carrossel'));
    });
    const detailModal = bootstrap.Modal.getOrCreateInstance($('#detalhe-produto'));
    const galleryModal = bootstrap.Modal.getOrCreateInstance($('#gallery-modal'));
    const toast = bootstrap.Toast.getOrCreateInstance($('#site-toast'), { delay: 3500 });
    function notify(message) {
        $('#toast-message').textContent = message;
        toast.show();
    }
________________________________________________________________________________
    // 3. Imagens

    function fallbackPhoto(img) {
        if (!img.isConnected) return;
        const placeholder = element('span', 'photo-fallback');
        placeholder.append(icon('image'), element('span', '', img.alt), element('small', '', img.dataset.photoSource ? 'Foto externa indisponível; consulte a fonte no README.' : 'Foto indisponível.'));
        if (img.dataset.photoSource && !img.closest('button')) {
            const source = element('a', '', 'Ver foto original');
            source.href = img.dataset.photoSource;
            source.target = '_blank';
            source.rel = 'noopener noreferrer';
            placeholder.append(source);
        }
        img.replaceWith(placeholder);
    }
    function watchImages(root = document) {
        $$('img', root).forEach(img => {
            if (img.dataset.watched) return;
            img.dataset.watched = 'true';
            img.addEventListener('error', () => fallbackPhoto(img), { once: true });
            if (img.complete && img.naturalWidth === 0) fallbackPhoto(img);
        });
    }
    function productPhoto(product) {
        const img = product.photo.cloneNode(true);
        delete img.dataset.watched;
        return img;
    }
_____________________________________________________________________
    // 4. Busca, filtros, slider e ordenação

    const filters = $('#filter-form');
    const range = $('#faixa-preco');
    const sort = $('#ordenar-catalogo');
    function applyFilters() {
        const categories = $$('input[name="categoria"]:checked', filters).map(input => input.value);
        const materials = $$('input[name="material"]:checked', filters).map(input => input.value);
        const ceiling = Number(range.value) * 100;
        let visible = 0;
        const ordered = [...cards].sort((a, b) => {
            const pa = products.get(a.dataset.product);
            const pb = products.get(b.dataset.product);
            if (sort.value === 'preco') return pa.price - pb.price;
            if (sort.value === 'maior') return pb.price - pa.price;
            if (sort.value === 'nome') return pa.name.localeCompare(pb.name, 'pt-BR');
            return pa.index - pb.index;
        });
        ordered.forEach(card => {
            const p = products.get(card.dataset.product);
            const matches = (!categories.length || categories.includes(p.category)) &&
                (!materials.length || materials.includes(p.material)) && p.price <= ceiling &&
                normalize(`${p.name} ${p.description} ${materialLabels[p.material]}`).includes(search);
            card.hidden = !matches;
            if (matches) visible++;
            grid.append(card);
        });
        $('#product-count').textContent = `${visible} ${visible === 1 ? 'produto' : 'produtos'}`;
        $('#catalog-empty').hidden = visible !== 0;
        $('#price-output').textContent = money.format(Number(range.value));
    }
    filters.addEventListener('submit', event => { event.preventDefault(); applyFilters(); });
    filters.addEventListener('change', applyFilters);
    range.addEventListener('input', applyFilters);
    sort.addEventListener('change', applyFilters);
    filters.addEventListener('reset', () => {
        search = '';
        $('#input-busca').value = '';
        sort.value = 'relevancia';
        requestAnimationFrame(applyFilters);
    });
    $('#search-form').addEventListener('submit', event => {
        event.preventDefault();
        search = normalize($('#input-busca').value);
        applyFilters();
        location.hash = 'produtos';
    });
    $('#input-busca').addEventListener('input', event => {
        search = normalize(event.target.value);
        applyFilters();
    });
    $$('[data-category-link]').forEach(link => link.addEventListener('click', () => {
        $$('input[type="checkbox"]', filters).forEach(input => { input.checked = input.name === 'categoria' && input.value === link.dataset.categoryLink; });
        range.value = range.max;
        search = '';
        $('#input-busca').value = '';
        applyFilters();
    }));
______________________________________________________________________________________________________
    // 5. Favoritos e carrinho

    function updateFavoriteButtons() {
        $$('[data-favorite]').forEach(btn => {
            const selected = favorites.includes(btn.dataset.favorite);
            btn.setAttribute('aria-pressed', String(selected));
            btn.classList.toggle('active', selected);
            btn.replaceChildren(icon(selected ? 'heart-fill' : 'heart'));
            btn.setAttribute('aria-label', `${selected ? 'Remover dos favoritos' : 'Favoritar'}: ${products.get(btn.dataset.favorite).name}`);
        });
        if (activeProduct) {
            const selected = favorites.includes(activeProduct.id);
            $('#detail-favorite').setAttribute('aria-pressed', String(selected));
            $('#detail-favorite').replaceChildren(icon(selected ? 'heart-fill' : 'heart'), document.createTextNode(selected ? ' Remover dos favoritos' : ' Favoritar'));
        }
    }
    function renderFavorites() {
        const container = $('#favorite-grid');
        let ids = [...favorites].reverse();
        const order = $('#ordenar-favoritos').value;
        if (order === 'menor') ids.sort((a, b) => products.get(a).price - products.get(b).price);
        if (order === 'maior') ids.sort((a, b) => products.get(b).price - products.get(a).price);
        container.replaceChildren(...ids.map(id => products.get(id).card.cloneNode(true)));
        $('#favorite-empty').hidden = ids.length > 0;
        $('#favorite-count').textContent = `${ids.length} ${ids.length === 1 ? 'produto salvo' : 'produtos salvos'}`;
        $('#count-favoritos').textContent = String(ids.length);
        updateFavoriteButtons();
        watchImages(container);
    }
    function toggleFavorite(id) {
        if (!products.has(id)) return;
        const exists = favorites.includes(id);
        favorites = exists ? favorites.filter(item => item !== id) : [...favorites, id];
        save('favorites', favorites);
        renderFavorites();
        notify(exists ? 'Produto removido dos favoritos.' : 'Produto salvo nos favoritos.');
    }
    function renderCart() {
        const container = $('#cart-items');
        let total = 0;
        let count = 0;
        const items = Object.entries(cart).map(([id, qty]) => {
            const p = products.get(id);
            count += qty;
            total += p.price * qty;
            const article = element('article', 'cart-item');
            const photo = element('figure');
            photo.append(productPhoto(p));
            const info = element('div', 'cart-item-info');
            info.append(element('h3', '', p.name), element('p', 'price', formatPrice(p.price * qty)), element('small', '', `${formatPrice(p.price)} por unidade`));
            const controls = element('div', 'cart-item-controls');
            const minus = button('−', 'cartMinus', id, `Diminuir quantidade de ${p.name}`);
            minus.disabled = qty <= 1;
            const plus = button('+', 'cartPlus', id, `Aumentar quantidade de ${p.name}`);
            plus.disabled = qty >= 20;
            const remove = button('', 'cartRemove', id, `Remover ${p.name}`, 'outline-secondary');
            remove.append(icon('trash'));
            controls.append(minus, element('span', '', String(qty)), plus, remove);
            article.append(photo, info, controls);
            return article;
        });
        container.replaceChildren(...items);
        $('#cart-empty').hidden = items.length > 0;
        $('#count-carrinho').textContent = String(count);
        $('#cart-subtotal').textContent = formatPrice(total);
        $('#cart-total').textContent = formatPrice(total);
        $('#checkout').disabled = items.length === 0;
        watchImages(container);
    }
    function addCart(id, qty = 1) {
        if (!products.has(id) || !Number.isInteger(qty) || qty < 1) return;
        if ((cart[id] || 0) + qty > 20) {
            notify('Limite de 20 unidades por produto.');
            return;
        }
        cart[id] = (cart[id] || 0) + qty;
        save('cart', cart);
        renderCart();
        notify('Produto adicionado ao carrinho.');
    }
    function changeCart(id, delta) {
        if (!cart[id]) return;
        if (delta === 0) delete cart[id];
        else cart[id] = Math.min(20, Math.max(1, cart[id] + delta));
        save('cart', cart);
        renderCart();
    }
    $('#ordenar-favoritos').addEventListener('change', renderFavorites);
    $('#checkout').addEventListener('click', () => {
        if (!profile) {
            notify('Entre no perfil demonstrativo para simular a compra.');
            location.hash = 'login';
            return;
        }
        if (!Object.keys(cart).length) return;
        cart = {};
        save('cart', cart);
        renderCart();
        notify('Compra simulada com sucesso! Nenhuma cobrança ou pedido real.');
    });
______________________________________________________________________________
    // 6. Detalhes individuais e avaliações com média calculada.

    function reviewData(id) {
        const list = Array.isArray(reviews[id]) ? reviews[id] : [];
        return list.filter(item => item && typeof item.name === 'string' && typeof item.comment === 'string' && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5);
    }
    function renderReviews() {
        if (!activeProduct) return;
        const list = reviewData(activeProduct.id);
        const summary = $('#rating-summary');
        if (list.length) {
            const avg = list.reduce((sum, item) => sum + item.rating, 0) / list.length;
            summary.textContent = `${avg.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}/5 · ${list.length} ${list.length === 1 ? 'avaliação' : 'avaliações'}`;
        } else summary.textContent = 'Ainda não há avaliações para este produto.';
        $('#review-list').replaceChildren(...list.map(item => {
            const article = element('article', 'review-card');
            const stars = element('p', 'stars', '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating));
            const accessibleRating = element('span', 'visually-hidden', `Nota: ${item.rating} de 5 estrelas`);
            const visualRating = element('span', '', stars.textContent);
            visualRating.setAttribute('aria-hidden', 'true');
            stars.replaceChildren(accessibleRating, visualRating);
            article.append(element('h4', '', item.name), stars, element('small', 'form-note', 'Avaliação demonstrativa · compra não verificada'), element('p', '', item.comment));
            return article;
        }));
    }
    function openDetail(id, trigger) {
        const p = products.get(id);
        if (!p) return;
        activeProduct = p;
        $('#detail-title').textContent = p.name;
        $('#detail-price').textContent = formatPrice(p.price);
        $('#detail-description').textContent = p.description;
        $('#detail-material').textContent = `Acabamento ilustrativo: ${materialLabels[p.material]}.`;
        $('#detail-photo').replaceChildren(productPhoto(p), element('figcaption', '', 'Foto ilustrativa; características não comerciais.'));
        $('#detail-quantity').value = '1';
        $('#review-form').reset();
        updateFavoriteButtons();
        renderReviews();
        watchImages($('#detail-photo'));
        detailModal.show(trigger);
        if (trigger) $('#detalhe-produto').addEventListener('hidden.bs.modal', () => { if (trigger.isConnected) trigger.focus(); }, { once: true });
    }
    const quantity = $('#detail-quantity');
    $('#detail-minus').addEventListener('click', () => { quantity.value = String(Math.max(1, (Number(quantity.value) || 1) - 1)); });
    $('#detail-plus').addEventListener('click', () => { quantity.value = String(Math.min(20, (Number(quantity.value) || 0) + 1)); });
    $('#detail-add').addEventListener('click', () => { if (activeProduct && quantity.reportValidity()) addCart(activeProduct.id, Number(quantity.value)); });
    $('#detail-favorite').addEventListener('click', () => { if (activeProduct) toggleFavorite(activeProduct.id); });
    $('#review-form').addEventListener('submit', event => {
        event.preventDefault();
        if (!activeProduct) return;
        const name = $('#review-name').value.trim();
        const comment = $('#review-comment').value.trim();
        const rating = Number($('#review-rating').value);
        if (name.length < 2 || comment.length < 3 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            notify('Preencha o nome e um comentário válido.');
            return;
        }
        reviews[activeProduct.id] = [{ name, rating, comment }, ...reviewData(activeProduct.id)].slice(0, 50);
        save('reviews', reviews);
        renderReviews();
        event.target.reset();
        notify('Avaliação demonstrativa adicionada.');
    });
________________________________________________________________________________
    // Delegação de eventos

    document.addEventListener('click', event => {
        const target = event.target.closest('button');
        if (!target) return;
        const d = target.dataset;
        if (d.detail) openDetail(d.detail, target);
        if (d.favorite) toggleFavorite(d.favorite);
        if (d.add) addCart(d.add);
        if (d.cartMinus) changeCart(d.cartMinus, -1);
        if (d.cartPlus) changeCart(d.cartPlus, 1);
        if (d.cartRemove) changeCart(d.cartRemove, 0);
    });
___________________________________________________________________________
    // 7. Galeria / lightbox: navegação circular, setas e teclado.

    const galleryButtons = $$('[data-gallery]');
    const gallery = galleryButtons.map(btn => ({ photo: $('img', btn).cloneNode(true), title: $('figcaption', btn.parentElement).textContent.trim() }));
    let galleryIndex = 0;
    function renderGallery() {
        const item = gallery[galleryIndex];
        const img = item.photo.cloneNode(true);
        img.loading = 'eager';
        $('#gallery-preview').replaceChildren(img, element('figcaption', '', item.title));
        $('#gallery-position').textContent = `${galleryIndex + 1} de ${gallery.length}`;
        watchImages($('#gallery-preview'));
    }
    function moveGallery(delta) {
        galleryIndex = (galleryIndex + delta + gallery.length) % gallery.length;
        renderGallery();
    }
    galleryButtons.forEach((btn, index) => btn.addEventListener('click', () => {
        galleryIndex = index;
        renderGallery();
        galleryModal.show(btn);
        $('#gallery-modal').addEventListener('hidden.bs.modal', () => btn.focus(), { once: true });
    }));
    $('#gallery-prev').addEventListener('click', () => moveGallery(-1));
    $('#gallery-next').addEventListener('click', () => moveGallery(1));
    $('#gallery-modal').addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') moveGallery(-1);
        if (event.key === 'ArrowRight') moveGallery(1);
    });
_____________________________________________________________________________________________
    // 8. Perfil de demonstração: abas Bootstrap; nenhum dado de login é armazenado.

    function enterProfile(name) {
        profile = name;
        $('#profile-name').textContent = name;
        $('#account-tabs').hidden = true;
        $('#account-content').hidden = true;
        $('#profile-panel').hidden = false;
        $('#signin-form').reset();
        $('#signup-form').reset();
        notify('Perfil demonstrativo ativo.');
        $('#logout-button').focus();
    }
    $('#signin-form').addEventListener('submit', event => {
        event.preventDefault();
        enterProfile($('#signin-email').value.split('@')[0] || 'Cliente');
    });
    $('#signup-form').addEventListener('submit', event => {
        event.preventDefault();
        const name = $('#signup-name').value.trim();
        if (name.length < 2) { notify('Informe um nome válido.'); return; }
        enterProfile(name);
    });
    $('#logout-button').addEventListener('click', () => {
        profile = null;
        $('#profile-panel').hidden = true;
        $('#account-tabs').hidden = false;
        $('#account-content').hidden = false;
        bootstrap.Tab.getOrCreateInstance($('#signin-tab')).show();
        $('#signin-tab').focus();
        notify('Você saiu do perfil demonstrativo.');
    });
___________________________________________________________________________________________
    // 9. Date picker próprio: calendário opcional com input date nativo como alternativa.

    const dateInput = $('#contato-data');
    const calendar = $('#date-calendar');
    const dateToggle = $('#date-toggle');
    function localDate(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dateInput.min = localDate(today);
    let month = new Date(today.getFullYear(), today.getMonth(), 1);
    function setCalendar(open) {
        calendar.hidden = !open;
        dateToggle.setAttribute('aria-expanded', String(open));
        if (open) renderCalendar();
    }
    function renderCalendar() {
        const cells = $('#calendar-days');
        cells.replaceChildren(...['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(day => element('span', '', day)));
        $('#calendar-month').textContent = month.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
        $('#date-prev').disabled = month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();
        for (let i = 0; i < month.getDay(); i++) cells.append(element('span'));
        const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        for (let day = 1; day <= last; day++) {
            const date = new Date(month.getFullYear(), month.getMonth(), day);
            const value = localDate(date);
            const btn = element('button', `btn ${dateInput.value === value ? 'btn-primary' : 'btn-outline-secondary'}`, String(day));
            btn.type = 'button';
            btn.disabled = date < today;
            btn.setAttribute('aria-label', date.toLocaleDateString('pt-BR', { dateStyle: 'full' }));
            btn.addEventListener('click', () => {
                dateInput.value = value;
                dateInput.dispatchEvent(new Event('change', { bubbles: true }));
                setCalendar(false);
                dateInput.focus();
            });
            cells.append(btn);
        }
    }
    dateToggle.addEventListener('click', () => setCalendar(calendar.hidden));
    $('#date-prev').addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); renderCalendar(); });
    $('#date-next').addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); renderCalendar(); });
    calendar.addEventListener('keydown', event => { if (event.key === 'Escape') { setCalendar(false); dateToggle.focus(); } });
    dateInput.addEventListener('change', () => { if (!calendar.hidden) renderCalendar(); });
___________________________________________________________________________________________________
    // 10. Validação de formulário

    const contact = $('#contact-form');
    const trimmedFields = ['#contato-nome', '#contato-assunto', '#contato-mensagem'];
    function validateText(input) {
        input.setCustomValidity(input.value.trim().length >= input.minLength ? '' : `Informe pelo menos ${input.minLength} caracteres válidos.`);
    }
    trimmedFields.forEach(selector => {
        const input = $(selector);
        input.addEventListener('blur', () => { if (input.value) validateText(input); });
        input.addEventListener('input', () => input.setCustomValidity(''));
    });
    contact.addEventListener('submit', event => {
        event.preventDefault();
        trimmedFields.forEach(selector => validateText($(selector)));
        if (!contact.reportValidity()) return;
        contact.reset();
        setCalendar(false);
        $('#contact-feedback').textContent = 'Formulário validado! Envio simulado; nenhum dado foi transmitido.';
        notify('Mensagem validada com sucesso (demonstração).');
    });
    contact.addEventListener('focusin', event => {
        if (event.target.matches('input, textarea, select')) $('#contact-feedback').textContent = '* Campos obrigatórios. Não há envio ao servidor.';
    });

    applyFilters();
    renderFavorites();
    renderCart();
    watchImages();
});
