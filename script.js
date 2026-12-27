const categories = [
  { id: "pizza", label: "Пицца", description: "Пицца с разными начинками" },
  { id: "hot-rolls", label: "Горячие роллы", description: "Тёплые роллы из свежих ингредиентов" },
  { id: "baked-rolls", label: "Запечённые роллы", description: "Запечённые роллы с нежным соусом" },
  { id: "cold-rolls", label: "Холодные роллы", description: "Классические и фирменные роллы" },
  { id: "sides", label: "Гарниры", description: "Дополнения к основному заказу" },
  { id: "sauces", label: "Соусы", description: "Соусы для пиццы и роллов" }
];

const items = [
  { id:"julien", category:"pizza", name:"Жульен", description:"Курица, грибы, сливочный соус и сыр", price:500, weight:"30 см", image:"images_for_delivery_krainovka/жульен-пицца.jpg", popular:true },
  { id:"caesar-pizza", category:"pizza", name:"Цезарь", description:"Курица, листья салата, томаты и сыр", price:500, weight:"30 см", image:"images_for_delivery_krainovka/цезарь-пицца.jpg" },
  { id:"oishi-pizza", category:"pizza", name:"Ойси", description:"Рыба, сыр и фирменный соус", price:550, weight:"30 см", image:"images_for_delivery_krainovka/ойси-пицца.jpg" },
  { id:"assorti-pizza", category:"pizza", name:"Ассорти", description:"Разные виды мяса, овощи и сыр", price:480, weight:"30 см", image:"images_for_delivery_krainovka/ассорти-пицца.jpg" },
  { id:"four-seasons", category:"pizza", name:"4 сезона", description:"Четыре вкусные зоны на одном корже", price:480, weight:"30 см", image:"images_for_delivery_krainovka/4_сезона-пицца.jpg", popular:true },
  { id:"chicken-pizza", category:"pizza", name:"Куриная", description:"Курица, сыр и томатный соус", price:480, weight:"30 см", image:"images_for_delivery_krainovka/куриная-пицца.jpg" },
  { id:"chicken-mushroom", category:"pizza", name:"Куриная с грибами", description:"Курица, шампиньоны и моцарелла", price:480, weight:"30 см", image:"images_for_delivery_krainovka/куриная с грибами-пицца.jpg" },
  { id:"meat-pizza", category:"pizza", name:"Мясная", description:"Ветчина, пепперони, курица и моцарелла", price:480, weight:"30 см", image:"images_for_delivery_krainovka/мясная-пицца.jpg", popular:true },
  { id:"four-cheeses", category:"pizza", name:"4 сыра", description:"Моцарелла, пармезан и сливочный соус", price:470, weight:"30 см", image:"images_for_delivery_krainovka/4_сыра-пицца.jpg" },
  { id:"pepperoni", category:"pizza", name:"Пепперони", description:"Пепперони, моцарелла и томатный соус", price:450, weight:"30 см", image:"images_for_delivery_krainovka/пепперони-пицца.jpg" },

  { id:"caesar-chicken-hot", category:"hot-rolls", name:"Цезарь с курицей", description:"Курица, сливочный сыр и свежие овощи", price:330, weight:"250 г", image:"images_for_delivery_krainovka/цезарь_с_курицей-роллы.jpg" },
  { id:"caesar-shrimp-hot", category:"hot-rolls", name:"Цезарь с креветкой", description:"Креветка, сыр и овощи", price:350, weight:"250 г", image:"images_for_delivery_krainovka/цезарь_с_креветкой-роллы.jpg", popular:true },
  { id:"caesar-salmon-hot", category:"hot-rolls", name:"Цезарь с лососем", description:"Лосось, сыр и свежие овощи", price:370, weight:"250 г", image:"images_for_delivery_krainovka/цезарь_с_лососем-роллы.jpg" },
  { id:"pikantnye", category:"hot-rolls", name:"Пикантные", description:"Острый соус, рис и начинка по сезону", price:350, weight:"250 г", image:"images_for_delivery_krainovka/пикантные-роллы.jpg" },
  { id:"alyaska", category:"hot-rolls", name:"Аляска", description:"Лосось, сливочный сыр и огурец", price:350, weight:"250 г", image:"images_for_delivery_krainovka/аляска-роллы.jpg" },
  { id:"goryachiy-shik", category:"hot-rolls", name:"Горячий шик", description:"Фирменная запечённая начинка", price:350, weight:"250 г", image:"images_for_delivery_krainovka/горячий_шик-роллы.jpg" },
  { id:"tempura-crab", category:"hot-rolls", name:"Темпура краб", description:"Краб, рис, нори и хрустящий темпура", price:350, weight:"250 г", image:"images_for_delivery_krainovka/темпура_краб-роллы.jpg" },
  { id:"tempura-furai", category:"hot-rolls", name:"Темпура Фурай", description:"Темпура с нежной начинкой и соусом", price:370, weight:"250 г", image:"images_for_delivery_krainovka/темпура_фурай-роллы.jpg" },
  { id:"yamamoto", category:"hot-rolls", name:"Ямамато", description:"Фирменный тёплый ролл", price:350, weight:"250 г", image:"images_for_delivery_krainovka/ямамато-роллы.jpg" },
  { id:"goryachiy-oishi", category:"hot-rolls", name:"Горячий ойси", description:"Рыба, сыр и пряный соус", price:380, weight:"250 г", image:"images_for_delivery_krainovka/горячий_ойси-роллы.jpg", popular:true },

  { id:"baked-chicken", category:"baked-rolls", name:"Запечённые с курицей", description:"Курица, рис, сыр и соус", price:350, weight:"250 г", image:"images_for_delivery_krainovka/запеченные_с_курицей-роллы.jpg" },
  { id:"baked-caesar", category:"baked-rolls", name:"Запечённый цезарь", description:"Курица, сыр, соус цезарь и зелень", price:380, weight:"250 г", image:"images_for_delivery_krainovka/запеченный_цезарь-роллы.jpg", popular:true },
  { id:"baked-salmon", category:"baked-rolls", name:"Запечённые с лососем", description:"Лосось, сливочный сыр и запечённый соус", price:380, weight:"250 г", image:"images_for_delivery_krainovka/запеченные_с_лососем-роллы.jpg" },
  { id:"malibu", category:"baked-rolls", name:"Малибу", description:"Креветка, нежный сыр и соус", price:350, weight:"250 г", image:"images_for_delivery_krainovka/малибу-роллы.jpg" },
  { id:"miyami-beach", category:"baked-rolls", name:"Маями бич", description:"Ролл с морепродуктами и запечённым соусом", price:380, weight:"250 г", image:"images_for_delivery_krainovka/маями_бич-роллы.jpg" },
  { id:"baked-shrimp", category:"baked-rolls", name:"Запечённые с креветкой", description:"Креветка, сливочный сыр и пряный соус", price:380, weight:"250 г", image:"images_for_delivery_krainovka/запеченные_с_креветкой-роллы.jpg", popular:true },

  { id:"cold-oishi", category:"cold-rolls", name:"Ойси", description:"Рыба, сливочный сыр и рис", price:380, weight:"240 г", image:"images_for_delivery_krainovka/ойси-роллы.jpg" },
  { id:"cold-crab-oishi", category:"cold-rolls", name:"Ойси краб", description:"Краб, огурец, сливочный сыр и рис", price:360, weight:"240 г", image:"images_for_delivery_krainovka/ойси_краб-роллы.jpg" },
  { id:"crazy-shrimp", category:"cold-rolls", name:"Бешенная креветка", description:"Креветка, острый соус и свежие овощи", price:380, weight:"240 г", image:"images_for_delivery_krainovka/бешенная_креветка-роллы.jpg", popular:true },
  { id:"crazy-salmon", category:"cold-rolls", name:"Бешенный лосось", description:"Лосось, острый соус и нежный сыр", price:380, weight:"240 г", image:"images_for_delivery_krainovka/бешенный_лосось-роллы.jpg" },
  { id:"saki-maki", category:"cold-rolls", name:"Сяки маки", description:"Классический ролл с лососем", price:260, weight:"160 г", image:"images_for_delivery_krainovka/сяки_мяки-роллы.jpg" },
  { id:"philadelphia", category:"cold-rolls", name:"Филадельфия", description:"Лосось, сливочный сыр, огурец и рис", price:370, weight:"240 г", image:"images_for_delivery_krainovka/филадельфия-роллы.jpg", popular:true },

  { id:"french-fries", category:"sides", name:"Картошка фри", description:"Хрустящий картофель фри", price:200, weight:"150 г", image:"images_for_delivery_krainovka/картошка_фри-гарниры.jpg" },
  { id:"country-potatoes", category:"sides", name:"Картошка по-деревенски", description:"Картофель по-домашнему с хрустящей корочкой", price:220, weight:"180 г", image:"images_for_delivery_krainovka/картошка_по_деревенски-гарниры.jpg" },
  { id:"nuggets", category:"sides", name:"Наггетсы", description:"Куриные наггетсы с соусом", price:250, weight:"180 г", image:"images_for_delivery_krainovka/наггетсы-гарниры.jpg" },

  { id:"soy-sauce", category:"sauces", name:"Соевый соус", description:"Классический соус к роллам", price:50, weight:"50 мл", image:"images_for_delivery_krainovka/соевый_соус-соусы.jpg" },
  { id:"wasabi", category:"sauces", name:"Васаби", description:"Острый японский соус", price:50, weight:"20 г", image:"images_for_delivery_krainovka/васаби-соусы.jpg" },
  { id:"ginger", category:"sauces", name:"Имбирь", description:"Маринованный имбирь", price:50, weight:"30 г", image:"images_for_delivery_krainovka/имбирь-соусы.jpg" }
];

const cart = new Map();
const formatPrice = value => `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;

const categoriesRoot = document.getElementById("categories");
const menuRoot = document.getElementById("menuContent");

function plusIcon() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
}

function renderMenu() {
  categoriesRoot.innerHTML = categories.map((category, index) =>
    `<a class="category-link${index === 0 ? " active" : ""}" href="#${category.id}" data-category="${category.id}">${category.label}</a>`
  ).join("");

  menuRoot.innerHTML = categories.map(category => {
    const categoryItems = items.filter(item => item.category === category.id);
    return `<section class="menu-section" id="${category.id}" data-category-section="${category.id}">
      <h2>${category.label}</h2>
      <p class="section-description">${category.description}</p>
      <div class="products">
        ${categoryItems.map(item => {
          return `<article class="product-card" data-product-id="${item.id}">
            <div class="product-image">
              <img src="${item.image}" alt="${item.name}" width="1254" height="1254" loading="lazy" decoding="async" fetchpriority="low">
              ${item.popular ? '<span class="popular">Популярное</span>' : ""}
            </div>
            <div class="product-info">
              <h3>${item.name}</h3>
              <p class="product-weight">${item.weight}</p>
              <p class="product-description">${item.description}</p>
              <div class="product-bottom">
                <span class="price">${formatPrice(item.price)}</span>
                ${productBottomHTML(item)}
              </div>
            </div>
          </article>`;
        }).join("")}
      </div>
    </section>`;
  }).join("");
}

function quantityControl(item, quantity) {
  return `<div class="quantity-control">
    <button type="button" data-change="${item.id}" data-delta="-1" aria-label="Уменьшить количество: ${item.name}">−</button>
    <span aria-live="polite">${quantity}</span>
    <button type="button" data-change="${item.id}" data-delta="1" aria-label="Увеличить количество: ${item.name}">+</button>
  </div>`;
}

function addItem(id) {
  const item = items.find(entry => entry.id === id);
  if (!item) return;
  const current = cart.get(id);
  cart.set(id, { ...item, quantity: current ? current.quantity + 1 : 1 });
  updateProductControls();
  updateCart();
}

function changeQuantity(id, delta) {
  const current = cart.get(id);
  if (!current) return;
  const quantity = current.quantity + delta;
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, { ...current, quantity });
  updateProductControls();
  updateCart();
}

function productBottomHTML(item) {
  const quantity = cart.get(item.id)?.quantity || 0;
  return quantity ? quantityControl(item, quantity) : `<button class="add-button" type="button" data-add="${item.id}">${plusIcon()}Добавить</button>`;
}

function updateProductControls() {
  document.querySelectorAll("[data-product-id]").forEach(card => {
    const item = items.find(entry => entry.id === card.dataset.productId);
    if (!item) return;
    const bottom = card.querySelector(".product-bottom");
    if (bottom) bottom.innerHTML = productBottomHTML(item);
  });
}

function getCartStats() {
  let count = 0;
  let total = 0;
  cart.forEach(line => {
    count += line.quantity;
    total += line.price * line.quantity;
  });
  return { count, total };
}

function updateCart() {
  const { count, total } = getCartStats();
  document.getElementById("cartCount").textContent = count;
  const mobileCart = document.getElementById("mobileCart");
  mobileCart.hidden = count === 0;
  mobileCart.classList.toggle("visible", count > 0);
  document.getElementById("mobileCartInfo").textContent = `${count} • ${formatPrice(total)}`;

  const cartItems = document.getElementById("cartItems");
  const cartFooter = document.getElementById("cartFooter");

  if (!count) {
    cartItems.innerHTML = `<div class="empty-cart">
      <div class="empty-icon"><svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2"/></svg></div>
      <h3>Пока пусто</h3>
      <p>Добавьте роллы, пиццу или напитки — они появятся здесь.</p>
      <button type="button" id="chooseItems">Выбрать блюда</button>
    </div>`;
    cartFooter.hidden = true;
  } else {
    cartItems.innerHTML = `<ul style="list-style:none;margin:0;padding:0">${[...cart.values()].map(line => `<li class="cart-line line-added">
      <img class="cart-line-image" src="${line.image}" alt="${line.name}" loading="lazy" decoding="async">
      <div class="cart-line-main">
        <div class="cart-line-head">
          <div class="cart-line-title"><h3>${line.name}</h3><p>${formatPrice(line.price)} за порцию</p></div>
          <span class="cart-line-price">${formatPrice(line.price * line.quantity)}</span>
        </div>
        <div class="quantity-control cart-line-qty">
          <button type="button" data-change="${line.id}" data-delta="-1" aria-label="Уменьшить количество">−</button>
          <span>${line.quantity}</span>
          <button type="button" data-change="${line.id}" data-delta="1" aria-label="Увеличить количество">+</button>
        </div>
      </div>
    </li>`).join("")}</ul>`;
    cartFooter.hidden = false;
    document.getElementById("cartTotal").textContent = formatPrice(total);

    const selectedLines = [...cart.values()].filter(line => line.quantity > 0);
    const itemLines = selectedLines.map(line => `${line.quantity} × ${line.name} — ${line.price * line.quantity} ₽`);
    const fulfillment = document.querySelector('input[name="fulfillment"]:checked')?.value || "Доставка (такси)";
    const isDelivery = fulfillment.startsWith("Доставка");
    const details = document.getElementById("deliveryDetails");
    if (details) details.hidden = !isDelivery;
    const name = document.getElementById("customerName")?.value.trim() || "";
    const surname = document.getElementById("customerSurname")?.value.trim() || "";
    const address = document.getElementById("customerAddress")?.value.trim() || "";
    const customerName = [name, surname].filter(Boolean).join(" ");
    const detailsFilled = !isDelivery || (customerName && address);

    const messageLines = ["Здравствуйте! Хочу оформить заказ:", ""];
    if (isDelivery && customerName) messageLines.push(`Имя: ${customerName}`);
    if (isDelivery && address) messageLines.push(`Адрес: ${address}`);
    if (messageLines.length > 2) messageLines.push("");
    messageLines.push(...itemLines, "", `Способ получения: ${fulfillment}`, `Итого: ${total} ₽`);
    const message = messageLines.join("\n");

    const whatsappLink = document.getElementById("whatsappLink");
    whatsappLink.href = detailsFilled ? `https://wa.me/79898851080?text=${encodeURIComponent(message)}` : "#";
    whatsappLink.classList.toggle("disabled", !detailsFilled);
    whatsappLink.setAttribute("aria-disabled", String(!detailsFilled));

    const hint = document.getElementById("deliveryHint");
    if (hint) hint.hidden = !isDelivery || detailsFilled;
  }
}

function openCart() {
  document.getElementById("overlay").hidden = false;
  document.getElementById("overlay").classList.add("visible");
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("overlay").classList.remove("visible");
  document.getElementById("overlay").hidden = true;
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

renderMenu();
updateCart();

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) addItem(addButton.dataset.add);

  const changeButton = event.target.closest("[data-change]");
  if (changeButton) changeQuantity(changeButton.dataset.change, Number(changeButton.dataset.delta));

  if (event.target.closest("#chooseItems") || event.target.closest("#closeCart") || event.target.closest("#overlay")) closeCart();

  const categoryLink = event.target.closest("[data-category]");
  if (categoryLink) {
    document.querySelectorAll(".category-link").forEach(link => link.classList.remove("active"));
    categoryLink.classList.add("active");
    if (window.matchMedia("(max-width: 640px)").matches) {
      categoryLink.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("mobileCart").addEventListener("click", openCart);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
  if (!visible) return;
  const activeLink = document.querySelector(`.category-link[data-category="${visible.target.dataset.categorySection}"]`);
  document.querySelectorAll(".category-link").forEach(link => {
    link.classList.toggle("active", link === activeLink);
  });
  if (activeLink && window.matchMedia("(max-width: 640px)").matches) {
    activeLink.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}, { rootMargin: "-20% 0px -65%", threshold: [0, .2, .5] });

document.querySelectorAll(".menu-section").forEach(section => observer.observe(section));

document.addEventListener("change", event => {
  if (event.target.matches('input[name="fulfillment"]')) {
    const isDelivery = event.target.value.startsWith("Доставка");
    const details = document.getElementById("deliveryDetails");
    if (details) details.hidden = !isDelivery;
    updateCart();
  }
});

document.addEventListener("input", event => {
  if (event.target.matches("#customerName, #customerSurname, #customerAddress")) updateCart();
});
