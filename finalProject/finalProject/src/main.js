import '../css/styles.css';
import products from "./data/products.json";

let makerString = ``;
const cartArray = [];

const cartCount = document.querySelector(".cartCount");


//Didn't do saleBanner because I was sidetracked.

// function loadItems()
// {
//   items.coffeeMakers.forEach(item => {
//     let itemString = `
//       <div class="makerBox">
//         <div class="imgHolder">
//           <img src="${item.imgURL}" alt="${item.name}"/>
//         </div>

//         <h3>${item.name}</h3>
//         <div class="price">${item.price}</div>

//         <div class="hr"></div>
        
//         <div class="buyNow"></div>
//       </div>
//     `;

//     makerString += itemString;

//   });
//   cartCount.innerHTML = cartArray.length;
//   document.querySelector('#app').innerHTML = makerString;
//   addButtonListener();
// }

// //Btn id's aren't working
// function addButtonListener()
// {
//   const buttonsArray =document.querySelectorAll(".buyNow");

//   buttonsArray.forEach((button)=>
//   {
//     button.addEventListener("click", (e)=>
//     {
//       e.preventDefault();
//       let btnId = e.currentTarget.id;

//       cartArray.push(btnId);
//       console.log(cartArray);
//     });

//   })
// }

// loadItems();

class product
{
  constructor(
    id, trendTagTXT, trendTagColor, name, imgURL, colorSelectIMGS, colorSelectColors, sKitDiscPrice, sKitDiscBasePrice, price, discPrice, coupTXT, coupDisclaimer, coupColor, coupAmt, rating,reviewCount
  )
  {
    this.id = id;
    
    this.trenderTag_text = trendTagTXT;
    this.trenderTag_color = trendTagColor;
    
    this.name = name;
    this.imgURL = imgURL;
    
    this.colorSelection_Imgs = colorSelectIMGS;
    this.colorSelection_colors = colorSelectColors;
    
    this.starterKit_DiscPrice = sKitDiscPrice;
    this.starterKit_basePrice = sKitDiscBasePrice;
    
    this.disountPrice = discPrice;
    this.price = price;

    this.siteDealPrice = Number(price - discPrice).toFixed(2);

    /*I might replace all this with a boolean
      Since there's only one coupon at play, 
      If it has one, I could insert it inside the toString/
    */
    this.couponText = coupTXT; //Might not need this
    this.couponDisclaimer = coupDisclaimer; //Might not need this
    this.couponColor = coupColor; //Might not need this
    this.couponAmt = coupAmt;

    this.rating = rating;
    this.reviewCount = reviewCount;
  }

  toString()
  {
    return `
      <div class="productCard">
        <div class="trenderTag" style="background-color: ${this.trenderTag_color}">
          <p>${this.trenderTag_text}</p>
        </div>

        <div class="productImage">
          <img src="${this.imgURL}">
        </div>

        <div class="productColors">
          <div class="colorSelection"></div>
        </div>

        <p class="productName">${this.name}</p>

        <div class="productPricing">
          <div class="price_withStarterKit">
            <div class="pricing">
              <p class="discPrice">$${this.starterKit_DiscPrice}</p>
              <p class="basePrice">$${this.starterKit_basePrice}</p>
            </div>

            <p class="pricingDesc">With Keurig® Starter Kit</p>
          </div>

          <div class="dividerLine"></div>

          <div class="price_siteDeal">
            <div class="pricing">
              <p class="discPrice">$${this.disountPrice}</p>
              <p class="basePrice">$${this.price}</p>
            </div>

            <p class="pricingDesc">Site deal: $${this.siteDealPrice} Off</p>
          </div>
        </div>

        <div class="couponTag">
          <div class="couponBanner">
            <p>Coupon</p>
          </div>

          <p class="couponTXT">${this.couponText}<span class="couponDisclaimer">${this.couponDisclaimer}</span></p>
        </div>

        <div class="productRatingContainer">
          <span class="stars" style="--rating: ${this.rating}">★★★★★</span>

          <p class="ratingNumber">${this.rating}</p>

          <p class="divider">|</p>
    
          <p class="productReviews">${this.reviewCount}</p>
        </div>

        <img class="freeShippingIcon" src="../src/assets/icons/freeShippingIcon.png"/>

        <div class="compareCheckBoxContainer">
          <input type="checkbox" name="compareCheckBox" class="compareCheckBox">
          <p class="compareTxt">Compare</p>
        </div>
        
        <button class="buyNowBtn">BUY NOW</button>
      </div>
    `;
  }
}

function loadProducts()
{
  let productString = ``;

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
      item.reviewCount
    );

    productString += p.toString();
    break;
  }

  document.querySelector('.productsContainer').innerHTML = productString;
}

loadProducts()