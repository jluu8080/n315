import '../css/styles.css';
import products from "./data/products.json";
import { loadPage } from './model/model.js';
import { watchAuth, logOut } from "./services/auth.js";
import authFooter from "./footers/authFooter.js";
import homeFooter from "./footers/homeFooter.js";

const cartList = [];
const productList = [];

const cartBtnElement = document.querySelector(".cartBtn");
const cartCountElement = document.querySelector(".cartCount");

let loggedIn = false;

class product
{
  constructor
  (
    id, trendTagTXT, trendTagColor, name, imgURL, colorSelectIMGS, colorSelectColors, sKitDiscPrice, sKitDiscBasePrice, price, discPrice, coupTXT, coupDisclaimer, coupColor, coupAmt, rating, reviewCount, toggleCart = false
  )

  {
    this.id = id;

    this.trenderTag_text = trendTagTXT || "BREWER + 4 BOXES $75 WITH A KIT";
    this.trenderTag_color = trendTagColor || "#c9f2c7";

    this.name = name;
    this.imgURL = imgURL;

    this.colorSelection_Imgs = colorSelectIMGS;
    this.colorSelection_colors = colorSelectColors;

    this.starterKit_DiscPrice = sKitDiscPrice;
    this.starterKit_basePrice = sKitDiscBasePrice;

    this.disountPrice = discPrice;
    this.price = price;

    this.siteDealPrice = Number(price - discPrice).toFixed(2);

    this.couponText = coupTXT;
    this.couponDisclaimer = coupDisclaimer;
    this.couponColor = coupColor;
    this.couponAmt = coupAmt;

    this.rating = rating;
    this.reviewCount = reviewCount;

    this.toggleCart = toggleCart;
    this.toggleCartTXT = toggleCart ? "In Cart" : "Buy Now";

    this.element = this.createHTMLElement();
  }

  createHTMLElement()
  {
    const elmt = document.createElement("div");
    elmt.className = "productCard";
    elmt.innerHTML = this.toString();
    elmt.dataset.id = this.id;
    return elmt;
  }

  onToggleCart()
  {
    if (!this.toggleCart)
    {
      this.toggleCartTXT = "In Cart";
      cartList.push(this);
      alert(`${this.name} was added to your cart.`);
    }
    else
    {
      this.toggleCartTXT = "Buy Now";
      removeFromCart(this.id);
      alert(`${this.name} was removed from your cart.`);
    }

    this.toggleCart = !this.toggleCart;
    updateCartCount();
  }

  toString()
  {
    return `
        ${this.trenderTag_text ? `
        <div class="productCard_trenderTag" style="background-color: ${this.trenderTag_color}">
          <p>${this.trenderTag_text}</p>
        </div>` : ""}

        <div class="productCard_image">
          <img src="${this.imgURL}">
        </div>

        ${this.colorSelection_colors.length > 0 ? `
        <div class="productCard_colors">
          <div class="productCard_colorSelection"></div>
        </div>` : ""}

        <p class="productCard_name">${this.name}</p>

        <div class="productCard_pricing">
          <div class="productCard_priceStarterKit">
            <div class="productCard_priceAmounts">
              <p class="productCard_discPrice">$${this.starterKit_DiscPrice}</p>
              <p class="productCard_basePrice">$${this.starterKit_basePrice}</p>
            </div>

            <p class="productCard_pricingDesc">With Keurig® Starter Kit</p>
          </div>

          <div class="productCard_pricingDivider"></div>

          <div class="productCard_priceSiteDeal">
            <div class="productCard_priceAmounts">
              <p class="productCard_discPrice">$${this.disountPrice}</p>
              <p class="productCard_basePrice">$${this.price}</p>
            </div>

            <p class="productCard_pricingDesc">Site deal: $${this.siteDealPrice} Off</p>
          </div>
        </div>

        ${this.couponText ? `
        <div class="productCard_coupon">
          <div class="productCard_couponBanner">
            <p>Coupon</p>
          </div>

          <p class="productCard_couponTxt">${this.couponText}<span class="productCard_couponDisclaimer">${this.couponDisclaimer}</span></p>
        </div>` : ""}

        <div class="productCard_rating">
          <span class="productCard_stars" style="--rating: ${this.rating}">★★★★★</span>
          <p class="productCard_ratingNumber">${this.rating}</p>
          <p class="productCard_ratingDivider">|</p>
          <p class="productCard_reviews">${this.reviewCount}</p>
        </div>

        <img class="productCard_freeShippingIcon" src="../src/assets/icons/freeShippingIcon.png"/>

        <div class="productCard_compare">
          <input type="checkbox" name="compareCheckBox" class="productCard_compareCheckBox">
          <p class="productCard_compareTxt">Compare</p>
        </div>

        <button class="productCard_buyNowBtn">${this.toggleCartTXT}</button>
    `;
  }
}

function updateCartCount()
{
  if (cartCountElement) cartCountElement.textContent = cartList.length;
}

function removeFromCart(id)
{
  const index = cartList.findIndex(p => p.id == id);
  if (index !== -1) cartList.splice(index, 1);
}

function renderCart()
{
  const itemsContainer = document.querySelector(".cartItems");
  if (!itemsContainer) return;

  const countEl  = document.querySelector(".cartSummary_num");
  const titleEl  = document.querySelector(".cartSummary_title");
  const footerEl = document.querySelector(".cartFooter");
  const totalEl  = document.querySelector(".cartFooter_total");

  countEl.textContent = cartList.length;
  itemsContainer.innerHTML = "";

  if (cartList.length === 0)
  {
    titleEl.textContent = "You don't have any items in your shopping cart";
    footerEl.style.display = "none";
    return;
  }

  titleEl.textContent = "Your shopping cart";
  footerEl.style.display = "";

  let total = 0;

  for (const item of cartList)
  {
    total += Number(item.disountPrice);

    const row = document.createElement("div");
    row.className = "cartItem";
    row.dataset.id = item.id;
    row.innerHTML = `
      <img class="cartItem_img" src="${item.imgURL}" alt="${item.name}">
      <div class="cartItem_info">
        <p class="cartItem_name">${item.name}</p>
        <p class="cartItem_price">$${item.disountPrice} <span class="cartItem_basePrice">$${item.price}</span></p>
      </div>
      <button class="cartItem_removeBtn">Remove</button>
    `;

    row.querySelector(".cartItem_removeBtn").addEventListener("click", () => {
      removeFromCart(item.id);
      item.toggleCart = false;
      item.toggleCartTXT = "Buy Now";
      updateCartCount();
      alert(`${item.name} was removed from your cart.`);
      renderCart();
    });

    itemsContainer.appendChild(row);
  }

  totalEl.textContent = `$${total.toFixed(2)}`;
}

function addEmptyCartListener()
{
  const emptyBtn = document.querySelector(".cartFooter_emptyBtn");
  if (!emptyBtn) return;

  emptyBtn.addEventListener("click", () => {
    for (const item of cartList)
    {
      item.toggleCart = false;
      item.toggleCartTXT = "Buy Now";
    }

    cartList.length = 0;
    updateCartCount();
    alert("Your cart has been emptied.");
    renderCart();
  });
}

function loadProducts()
{
  const productContainer = document.querySelector(".productsContainer");
  if (!productContainer) return;

  productList.length = 0;

  let cardCount = 0;

  for (const item of products.coffeeMakers)
  {
    const p = new product(
      item.id,
      item.trenderTag_text,
      item.trenderTag_color,
      item.name,
      item.imgURL,
      item.colorSelection_Imgs,
      item.colorSelection_colors,
      item.starterKit_DiscPrice,
      item.starterKit_basePrice,
      item.price,
      item.disountPrice,
      item.couponText,
      item.couponDisclaimer,
      item.couponColor,
      item.couponAmt,
      item.rating,
      item.reviewCount,
      cartList.some(c => c.id == item.id)
    );

    const inCart = cartList.find(c => c.id == item.id);
    if (inCart)
    {
      cartList[cartList.indexOf(inCart)] = p;
    }

    productList.push(p);
    productContainer.appendChild(p.element);

    cardCount++;

    if (cardCount === 7)
    {
      const promo = document.createElement("a");
      promo.href = "#";
      promo.className = "promoTile";
      promo.innerHTML = `<img src="src/assets/images/priceLockImage.avif" alt="Price Lock Image 2027" class="promoTile_img">`;
      productContainer.appendChild(promo);
    }
  }
}

function addBuyNowEventListeners()
{
  const productContainer = document.querySelector(".productsContainer");
  if (!productContainer) return;

  productContainer.addEventListener("click", (e) => {
    const buyNowBtn = e.target.closest(".productCard_buyNowBtn");
    if (!buyNowBtn) return;

    const cardID = buyNowBtn.closest(".productCard").dataset.id;
    const item = productList.find(p => p.id == cardID);
    if (!item) return;

    item.onToggleCart();
    buyNowBtn.textContent = item.toggleCartTXT;
  });
}

async function changeRoute(page)
{
  const pageID = page || window.location.hash.replace("#", "") || "home";

  const authPages = ["signIn", "createAccount"];
  const isAuth = authPages.includes(pageID);

  document.body.className = pageID;
  await loadPage(pageID);

  document.querySelector("#footerSlot").innerHTML = isAuth ? authFooter() : homeFooter();

  document.querySelector("header").style.display = isAuth ? "none" : "";

  if (pageID === "home")
  {
    loadProducts();
    addBuyNowEventListeners();
  }

  if (pageID === "cart")
  {
    renderCart();
    addEmptyCartListener();
  }
}

if (cartBtnElement)
{
  cartBtnElement.addEventListener("click", () => {
    window.location.hash = "cart";
  });
}

function initApp()
{
  changeRoute(null);
  window.addEventListener("hashchange", () => changeRoute(null));
}

initApp();

const accountBtn = document.querySelector(".accountBtn");
const accountImg = accountBtn?.querySelector(".navBtn_icon");

const ICONS = {
  loggedOut: "src/assets/icons/accountIcon.png",
  loggedIn:  "src/assets/icons/signOutIcon.png",
};

if (accountBtn && accountImg) {
  watchAuth((user) => {
    loggedIn = !!user;
    accountImg.src = user ? ICONS.loggedIn : ICONS.loggedOut;
    accountImg.alt = user ? "Sign Out" : "Account";
  });


  accountBtn.addEventListener("click", async (e) => {
    if (!loggedIn) return;

    e.preventDefault();
    await logOut();
    window.location.hash = "home";
  });
}
