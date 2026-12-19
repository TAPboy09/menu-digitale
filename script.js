const products = [
      // Panetteria & Salato
      { cat: 'panetteria', name: 'Pizza Margherita', desc: 'Al trancio', price: 2.50, emoji: '🍕' },
      { cat: 'panetteria', name: 'Pizza Rossa', desc: 'Al trancio', price: 2.50, emoji: '🍕' },
      { cat: 'panetteria', name: 'Pizza con olive taggiasche', desc: 'Al trancio', price: 2.90, emoji: '🍕' },
      { cat: 'panetteria', name: 'Pizza con patatine', desc: 'Al trancio', price: 2.90, emoji: '🍟' },
      { cat: 'panetteria', name: 'Pizza tonno e cipolla', desc: 'Al trancio', price: 2.90, emoji: '🍕' },
      { cat: 'panetteria', name: 'Pizza Zingara', desc: 'Al trancio', price: 2.90, emoji: '🍕' },
      { cat: 'panetteria', name: 'Pizza verdure fresche', desc: 'Al trancio', price: 2.90, emoji: '🥬' },
      { cat: 'panetteria', name: 'Pizza al gorgonzola', desc: 'Al trancio', price: 2.90, emoji: '🧀' },
      { cat: 'panetteria', name: 'Pizza patate al forno', desc: 'Al trancio', price: 2.90, emoji: '🥔' },
      { cat: 'panetteria', name: 'Focaccia / Pizza bianca normale', desc: 'Classica', price: 2.50, emoji: '🫓' },
      { cat: 'panetteria', name: 'Focaccia / Pizza bianca con stracchino', desc: 'Farcita', price: 2.90, emoji: '🫓' },
      { cat: 'panetteria', name: 'Focaccia / Pizza bianca con olive', desc: 'Farcita', price: 2.90, emoji: '🫒' },
      { cat: 'panetteria', name: 'Focaccia / Pizza bianca con pomodorini', desc: 'Farcita', price: 2.90, emoji: '🍅' },
      { cat: 'panetteria', name: 'Focaccia / Pizza bianca con cipolla', desc: 'Farcita', price: 2.90, emoji: '🧅' },
      { cat: 'rosticceria', name: 'Msemmen semplice', desc: 'Sfoglia tradizionale', price: 1.50, emoji: '🥞' },
      { cat: 'rosticceria', name: 'Msemmen con formaggio', desc: '1 aggiunta (+1,00 €)', price: 2.50, emoji: '🧀' },
      { cat: 'rosticceria', name: 'Msemmen con uovo', desc: '1 aggiunta (+1,00 €)', price: 2.50, emoji: '🍳' },
      { cat: 'rosticceria', name: 'Msemmen con formaggio e uovo', desc: '2 aggiunte (+1,00 € cad.)', price: 3.50, emoji: '🍳' },
      { cat: 'rosticceria', name: 'Msemmen ripieno (carne trita e verdure)', desc: 'Farcito caldo', price: 2.00, emoji: '🥙' },
      { cat: 'rosticceria', name: '3 pizzette / focaccine', desc: 'Porzione da 3 pezzi', price: 1.00, emoji: '🍕' },
      { cat: 'panetteria', name: 'Focaccia tonda', desc: 'Al pezzo', price: 1.50, emoji: '🫓' },

      // Pasticceria & Dolci
      { cat: 'pasticceria', name: 'Millefoglie', desc: 'Classica', price: 1.50, emoji: '🍰' },
      { cat: 'pasticceria', name: 'Millefoglie speciale', desc: 'Speciale della casa', price: 2.00, emoji: '🍰' },
      { cat: 'pasticceria', name: 'Tortini alla crema', desc: 'Al pezzo', price: 2.00, emoji: '🥧' },
      { cat: 'pasticceria', name: 'Brioche', desc: 'Classica', price: 1.50, emoji: '🥐' },
      { cat: 'pasticceria', name: 'Bombole ripiene', desc: 'Farcite', price: 2.00, emoji: '🍩' },
      { cat: 'pasticceria', name: 'Brioche speciale (panna fresca)', desc: 'Con panna fresca', price: 2.00, emoji: '🥐' },

      // Bevande calde
      { cat: 'bevande-calde', name: 'Caffè', desc: 'Al banco', price: 1.30, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Caffè servito', desc: 'Servizio al tavolo', price: 1.50, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Tè', desc: 'Al banco', price: 1.30, emoji: '🍵' },
      { cat: 'bevande-calde', name: 'Tè servito', desc: 'Servizio al tavolo', price: 1.50, emoji: '🍵' },
      { cat: 'bevande-calde', name: 'Teiera (2 persone)', desc: 'Per 2 persone', price: 2.50, emoji: '🫖' },
      { cat: 'bevande-calde', name: 'Teiera (3 persone)', desc: 'Per 3 persone', price: 3.50, emoji: '🫖' },
      { cat: 'bevande-calde', name: 'Tè marocchino', desc: 'Alla menta', price: 1.50, emoji: '🍵' },
      { cat: 'bevande-calde', name: 'Cappuccino', desc: '', price: 1.60, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Marocchino', desc: '', price: 1.50, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Latte macchiato', desc: '', price: 2.00, emoji: '🥛' },
      { cat: 'bevande-calde', name: 'Ginseng, orzo o decaffeinato', desc: 'Tazza piccola', price: 1.50, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Ginseng, orzo o decaffeinato (Grande)', desc: 'Tazza grande', price: 1.80, emoji: '☕' },
      { cat: 'bevande-calde', name: 'Latte bianco', desc: '', price: 1.00, emoji: '🥛' },

      // Bevande fredde
      { cat: 'bevande-fredde', name: 'Bicchiere d\'acqua', desc: '', price: 0.50, emoji: '💧' },
      { cat: 'bevande-fredde', name: 'Acqua naturale', desc: 'Bottiglietta', price: 1.00, emoji: '💧' },
      { cat: 'bevande-fredde', name: 'Acqua frizzante', desc: 'Bottiglietta', price: 1.00, emoji: '🫧' },
      { cat: 'bevande-fredde', name: 'Spremuta', desc: 'Fresca', price: 2.80, emoji: '🍊' },
      { cat: 'bevande-fredde', name: 'Succhi', desc: 'Vari gusti', price: 2.50, emoji: '🧃' },
      { cat: 'bevande-fredde', name: 'Coca-Cola in lattina', desc: '33 cl', price: 2.50, emoji: '🥤' },
      { cat: 'bevande-fredde', name: 'Tè in lattina', desc: '33 cl', price: 2.50, emoji: '🥫' },
      { cat: 'bevande-fredde', name: 'Coca-Cola in vetro', desc: 'Bottiglia in vetro', price: 3.00, emoji: '🍾' }
    ];

    const categoryMeta = {
      panetteria: {
        title: 'Panetteria',
        desc: 'Pizze al trancio e focacce'
      },
      rosticceria: {
        title: 'Rosticceria',
        desc: 'Msemmen, pizzette e specialità calde'
      },
      pasticceria: {
        title: 'Pasticceria e colazione',
        desc: 'Dolci, cornetti e piccole golosità'
      },
      'bevande-calde': {
        title: 'Bevande calde',
        desc: 'Caffetteria, tè e infusi caldi'
      },
      'bevande-fredde': {
        title: 'Bevande fredde',
        desc: 'Acqua, spremute, succhi e bibite'
      }
    };

    // Stato dell'applicazione
    const cart = {};
    let activeCategory = 'tutti';
    let isOrderVisible = false;
    let currentCartCount = 0;

    // Riferimenti DOM principali
    const menuEl = document.getElementById('menu');
    const cartItemsEl = document.getElementById('cartitems');
    const totalEl = document.getElementById('total');
    const cartCountEl = document.getElementById('cartcount');
    const clearCartBtn = document.getElementById('clear-cart');
    const customerInput = document.getElementById('customer');
    const tableSelect = document.getElementById('table');
    const notesInput = document.getElementById('notes');
    const formErrorEl = document.getElementById('form-error');
    const sendOrderBtn = document.getElementById('send-order-btn');
    const orderSectionEl = document.getElementById('ordine');
    const stickyBarEl = document.getElementById('sticky-bar');
    const floatingCartEl = document.getElementById('floating-cart');
    const floatingCartBtn = document.getElementById('floating-cart-btn');
    const floatingCountEl = document.getElementById('floating-count');
    const floatingTotalEl = document.getElementById('floating-total');

    // Converte un prezzo in euro in centesimi interi per evitare errori in virgola mobile
    function toCents(price) {
      return Math.round(price * 100);
    }

    // Formatta un importo espresso in centesimi nel formato italiano "€ 0,00"
    function formatEuroFromCents(cents) {
      return '€ ' + (cents / 100).toFixed(2).replace('.', ',');
    }

    // Restituisce l'etichetta con singolare/plurale corretto
    function formatItemCount(count) {
      return count === 1 ? '1 prodotto' : count + ' prodotti';
    }

    // Mostra o nasconde il messaggio di errore inline e aggiorna lo stato dei campi
    function showError(message, fieldEl) {
      formErrorEl.textContent = message;
      formErrorEl.hidden = false;

      customerInput.classList.remove('is-invalid');
      customerInput.removeAttribute('aria-invalid');
      tableSelect.classList.remove('is-invalid');
      tableSelect.removeAttribute('aria-invalid');

      if (fieldEl) {
        fieldEl.classList.add('is-invalid');
        fieldEl.setAttribute('aria-invalid', 'true');
        fieldEl.focus();
      }
    }

    function clearError() {
      formErrorEl.textContent = '';
      formErrorEl.hidden = true;
      customerInput.classList.remove('is-invalid');
      customerInput.removeAttribute('aria-invalid');
      tableSelect.classList.remove('is-invalid');
      tableSelect.removeAttribute('aria-invalid');
    }

    // Aggiorna la visibilità della barra flottante in basso
    function updateFloatingCartVisibility() {
      const shouldShow = currentCartCount > 0 && !isOrderVisible;
      floatingCartEl.classList.toggle('visible', shouldShow);
      floatingCartEl.setAttribute('aria-hidden', String(!shouldShow));
    }

    // Renderizza le schede prodotto filtrate per categoria
    function renderMenu() {
      const cats = activeCategory === 'tutti'
        ? ['panetteria', 'rosticceria', 'pasticceria', 'bevande-calde', 'bevande-fredde']
        : [activeCategory];

      menuEl.innerHTML = cats.map(cat => {
        const itemsHtml = products
          .map((p, index) => ({ p, index }))
          .filter(item => item.p.cat === cat)
          .map(({ p, index }) => {
            const qty = cart[index] || 0;
            const inCartClass = qty > 0 ? ' in-cart' : '';
            const qtyActiveClass = qty > 0 ? ' active' : '';
            const disabledAttr = qty === 0 ? ' disabled' : '';

            return `
              <article class="product${inCartClass}">
                <div class="pemoji" aria-hidden="true">${p.emoji}</div>
                <div class="pinfo">
                  <div class="pname">${p.name}</div>
                  <div class="pdesc">${p.desc || 'Preparato al momento'}</div>
                  <div class="price">${formatEuroFromCents(toCents(p.price))}</div>
                </div>
                <div class="product-controls">
                  <span class="product-qty${qtyActiveClass}">Quantità: ${qty}</span>
                  <div class="qty-actions">
                    <button type="button" aria-label="Rimuovi ${p.name}" data-index="${index}" data-delta="-1"${disabledAttr}>−</button>
                    <button type="button" class="add" aria-label="Aggiungi ${p.name}" data-index="${index}" data-delta="1">+</button>
                  </div>
                </div>
              </article>
            `;
          }).join('');

        return `
          <section class="menu-section">
            <h2 class="section-title">${categoryMeta[cat].title}</h2>
            <p class="section-desc">${categoryMeta[cat].desc}</p>
            <div class="products">${itemsHtml}</div>
          </section>
        `;
      }).join('');
    }

    // Renderizza il riepilogo del carrello e aggiorna totali e contatori
    function renderCart() {
      const entries = Object.entries(cart);
      let totalCents = 0;
      let count = 0;

      if (!entries.length) {
        cartItemsEl.className = 'cartempty';
        cartItemsEl.textContent = 'Il carrello è vuoto. Aggiungi i tuoi prodotti preferiti!';
      } else {
        cartItemsEl.className = '';
        cartItemsEl.innerHTML = entries.map(([key, qty]) => {
          const index = Number(key);
          const product = products[index];
          const subtotalCents = toCents(product.price) * qty;
          totalCents += subtotalCents;
          count += qty;

          return `
            <div class="cartrow">
              <div>
                <strong>${product.name}</strong><br>
                <span class="cartrow-price">${formatEuroFromCents(subtotalCents)}</span>
              </div>
              <div class="qty">
                <button type="button" aria-label="Rimuovi ${product.name} dal carrello" data-index="${index}" data-delta="-1">−</button>
                <b>${qty}</b>
                <button type="button" aria-label="Aggiungi ${product.name} al carrello" data-index="${index}" data-delta="1">+</button>
              </div>
            </div>
          `;
        }).join('');
      }

      currentCartCount = count;
      const formattedTotal = formatEuroFromCents(totalCents);
      const formattedCount = formatItemCount(count);

      totalEl.textContent = formattedTotal;
      cartCountEl.textContent = formattedCount;
      clearCartBtn.hidden = count === 0;

      floatingCountEl.textContent = formattedCount;
      floatingTotalEl.textContent = formattedTotal;
      updateFloatingCartVisibility();
    }

    // Aggiorna la quantità di un prodotto nel carrello
    function changeQty(index, delta) {
      const next = (cart[index] || 0) + delta;
      if (next <= 0) {
        delete cart[index];
      } else {
        cart[index] = next;
        clearError();
      }
      renderMenu();
      renderCart();
    }

    // Svuota completamente il carrello
    function clearCart() {
      Object.keys(cart).forEach(key => delete cart[key]);
      clearError();
      renderMenu();
      renderCart();
    }

    const sendSmsBtn = document.getElementById('send-sms-btn');

    // Valida i dati e restituisce il messaggio pronto per WhatsApp o SMS
    function buildOrderMessage() {
      const entries = Object.entries(cart);
      if (!entries.length) {
        showError('Aggiungi almeno un prodotto al carrello prima di inviare l\'ordine.', null);
        return null;
      }

      const name = customerInput.value.trim();
      const tableNumber = tableSelect.value;
      const notes = notesInput.value.trim();

      if (!name) {
        showError('Inserisci il tuo nome per completare l\'ordine.', customerInput);
        return null;
      }

      if (!tableNumber) {
        showError('Seleziona il numero del tavolo per completare l\'ordine.', tableSelect);
        return null;
      }

      clearError();

      let totalCents = 0;
      const lines = entries.map(([key, quantity]) => {
        const product = products[Number(key)];
        const subtotalCents = toCents(product.price) * quantity;
        totalCents += subtotalCents;
        return `- ${product.name} x${quantity}: ${formatEuroFromCents(subtotalCents)}`;
      });

      const messageParts = [
        "ORDINE D'ACAJA PANCAFFÈ",
        `Nome: ${name}`,
        `Tavolo: ${tableNumber}`,
        '',
        ...lines,
        '',
        `TOTALE: ${formatEuroFromCents(totalCents)}`
      ];

      if (notes) {
        messageParts.push(`Note: ${notes}`);
      }

      return messageParts.join('\n');
    }

    // Apre WhatsApp con il riepilogo dell'ordine
    function sendOrder() {
      try {
        const message = buildOrderMessage();
        if (!message) return;

        const phone = '393522271209';
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        // Navigazione diretta durante il clic: evita il blocco dei popup
        window.location.href = whatsappUrl;
      } catch (err) {
        showError('Si è verificato un problema nella preparazione del messaggio. Riprova.', null);
      }
    }

    // Apre l'app SMS del dispositivo con destinatario e testo dell'ordine precompilati
    function sendSmsOrder() {
      try {
        const message = buildOrderMessage();
        if (!message) return;

        const phone = '+393522271209';
        const smsUrl = `sms:${phone}?body=${encodeURIComponent(message)}`;

        window.location.href = smsUrl;
      } catch (err) {
        showError('Si è verificato un problema nella preparazione dell\'SMS. Riprova.', null);
      }
    }

    // Gestione delegata dei clic sui pulsanti +/- del menu e del carrello
    function handleQuantityClick(event) {
      const btn = event.target.closest('button[data-index][data-delta]');
      if (!btn || btn.disabled) return;
      const index = Number(btn.dataset.index);
      const delta = Number(btn.dataset.delta);
      changeQty(index, delta);
    }

    menuEl.addEventListener('click', handleQuantityClick);
    cartItemsEl.addEventListener('click', handleQuantityClick);

    // Gestione del cambio categoria con scorrimento intelligente verso l'inizio del menu
    document.querySelectorAll('.tab').forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        activeCategory = tabBtn.dataset.cat;

        document.querySelectorAll('.tab').forEach(btn => {
          const isActive = btn === tabBtn;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        renderMenu();

        // Se l'utente aveva già superato la barra sticky, riporta dolcemente all'inizio del menu
        const stickyTop = stickyBarEl.getBoundingClientRect().top;
        if (stickyTop <= 1) {
          menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Rimozione immediata dell'errore quando l'utente compila i campi richiesti
    customerInput.addEventListener('input', () => {
      if (customerInput.value.trim()) {
        clearError();
      }
    });

    tableSelect.addEventListener('change', () => {
      if (tableSelect.value) {
        clearError();
      }
    });

    clearCartBtn.addEventListener('click', clearCart);
    sendOrderBtn.addEventListener('click', sendOrder);
    if (sendSmsBtn) {
      sendSmsBtn.addEventListener('click', sendSmsOrder);
    }

    floatingCartBtn.addEventListener('click', () => {
      orderSectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Popolamento dei tavoli da 1 a 15
    for (let i = 1; i <= 15; i++) {
      const option = document.createElement('option');
      option.value = String(i);
      option.textContent = 'Tavolo ' + i;
      tableSelect.appendChild(option);
    }

    // Nasconde automaticamente la barra flottante quando la sezione ordine è visibile sullo schermo
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        isOrderVisible = entries[0].isIntersecting;
        updateFloatingCartVisibility();
      }, { threshold: 0.12 });
      observer.observe(orderSectionEl);
    }

    // Render iniziale
    renderMenu();
    renderCart();

    // =========================================================================
    // SLIDESHOW FOTO DIETRO AL MENU (DISSOLVENZA FLUIDA A DUE LIVELLI)
    // =========================================================================
    const menuPhotos = [
      'img/locale_vuoto.jpg',
      'img/soffitta.jpg',
      'img/sala.jpg',
      'img/corridoio.jpg',
      'img/griglia.jpg',
      'img/bancone.jpg'
    ];

    const layerA = document.getElementById('menu-bg-a');
    const layerB = document.getElementById('menu-bg-b');

    if (menuPhotos.length > 0 && layerA && layerB) {
      const overlay = 'linear-gradient(rgba(247, 243, 236, 0.90), rgba(247, 243, 236, 0.94))';
      const loadedPhotos = [];
      let activeLayer = layerA;
      let standbyLayer = layerB;
      let currentPhotoIndex = 0;

      const showPhotoSmoothly = (photoUrl) => {
        const bgValue = `${overlay}, url("${photoUrl}")`;
        standbyLayer.style.backgroundImage = bgValue;

        // Forza il reflow prima di attivare la transizione di opacità
        void standbyLayer.offsetWidth;
        standbyLayer.classList.add('active');
        activeLayer.classList.remove('active');

        const temp = activeLayer;
        activeLayer = standbyLayer;
        standbyLayer = temp;
      };

      menuPhotos.forEach(src => {
        const img = new Image();
        img.onload = () => {
          loadedPhotos.push(src);
          if (loadedPhotos.length === 1) {
            activeLayer.style.backgroundImage = `${overlay}, url("${src}")`;
            activeLayer.classList.add('active');
          }
        };
        img.src = src;
      });

      setInterval(() => {
        if (loadedPhotos.length > 1) {
          currentPhotoIndex = (currentPhotoIndex + 1) % loadedPhotos.length;
          showPhotoSmoothly(loadedPhotos[currentPhotoIndex]);
        }
      }, 4500);
    }
