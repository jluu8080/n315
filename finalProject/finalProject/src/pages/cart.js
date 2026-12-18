
export default function cartPage()
{
    return `
    <main class="cartPage">
      <div class="returnsBanner">
        <span class="returnsBanner_icon">&#10003;</span>
        <p class="returnsBanner_txt">Free &amp; easy returns on all coffee makers</p>
      </div>

      <section class="cartSummary">
        <p class="cartSummary_count"><span class="cartSummary_num">0</span> Items</p>
        <h1 class="cartSummary_title">You don't have any items in your shopping cart</h1>
      </section>

      <section class="cartItems"></section>

      <div class="cartFooter" style="display: none">
        <p class="cartFooter_subtotal">Subtotal: <strong class="cartFooter_total">$0.00</strong></p>
        <button class="cartFooter_emptyBtn">Empty Cart</button>
      </div>
    </main>
    `;
}