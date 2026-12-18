export default function homeFooter()
{
    return `
    <footer class="homeFooter">
      <section class="homeFooter_info">
        <h2 class="homeFooter_infoTitle">Shop Coffee Makers</h2>

        <div class="homeFooter_infoBtns">
          <a href="#" class="homeFooter_infoBtn">Specialty Coffee Makers</a>
          <a href="#" class="homeFooter_infoBtn">Drip Coffee Makers</a>
          <a href="#" class="homeFooter_infoBtn">Budget-Friendly Coffee Makers</a>
          <a href="#" class="homeFooter_infoBtn">Space-Saving Coffee Makers</a>
        </div>

        <div class="homeFooter_infoContent">
          <p>Find the right coffee maker for your daily routine. Whether you're upgrading your current machine or buying your first brewer, Keurig® coffee makers are designed to make enjoying great coffee simple. With thoughtful features, reliable performance, and modern designs, today's coffee makers help you brew with confidence every day.</p>

          <h3>Coffee Makers 101: Understanding Your Options</h3>
          <p>A coffee maker is more than just a kitchen appliance - it's part of how you start your day, recharge in the afternoon, or wind down in the evening. Modern coffee makers are built for convenience, consistency, and flavor, making it easier than ever to enjoy coffee at home or at work.</p>
          <p>When choosing a coffee maker, consider:</p>
          <ul>
            <li>How much coffee you typically brew</li>
            <li>How much space you have on your countertop</li>
            <li>Features that make your routine easier, like quick brewing and easy cleanup</li>
          </ul>
          <p>If you already know the style you're looking for, explore more specific options such as <a href="#" class="homeFooter_infoLink">single serve coffee makers</a>, <a href="#" class="homeFooter_infoLink">iced coffee makers</a>, or <a href="#" class="homeFooter_infoLink">Smart Wi-Fi enabled coffee makers</a>.</p>

          <h3>Coffee Makers Designed for Everyday Convenience</h3>
          <p>Today's coffee makers are designed to fit seamlessly into busy lifestyles. From compact footprints to intuitive controls, modern machines help you brew quickly without sacrificing taste. Many models are built with easy maintenance in mind, so <a href="#" class="homeFooter_infoLink">keeping your coffee maker clean and running smoothly</a> is simple.</p>

          <h3>How to Choose the Best Coffee Maker for You</h3>
          <p>The best coffee maker is one that matches your habits and preferences. If you brew one cup at a time, prefer different cup sizes, or want added flexibility in how you enjoy your coffee, exploring different machine features can help you find the right fit.</p>

          <h3>Coffee Maker FAQs</h3>
          <p class="homeFooter_question">What is the difference between coffee makers?</p>
          <p>Coffee makers vary in size, brewing style, and features. Some are designed for quick, individual cups, while others focus on flexibility and customization. Choosing the right one depends on how you like to brew and drink your coffee.</p>
          <p class="homeFooter_question">How do I maintain my coffee maker?</p>
          <p>Regular cleaning and descaling help keep your coffee maker brewing at its best. Many machines have removable parts that are easy to wash, and routine maintenance supports long-term performance.</p>
          <p class="homeFooter_question">How long do coffee makers last?</p>
          <p>With proper care and regular cleaning, a quality coffee maker can provide years of reliable brewing. Following recommended maintenance steps helps ensure consistent flavor and performance over time.</p>
        </div>
      </section>
      <div class="homeFooter_topBar">
        <div class="homeFooter_topLeft">
          <a href="#" class="homeFooter_findStore">
            Find a Store
          </a>
          <span class="homeFooter_dot">•</span>
          <p>Customer Support: 866-901-BREW(2739)</p>
        </div>
        <div class="homeFooter_social">
          <p>Follow Us</p>
          <a href="#"><img src="src/assets/icons/twitterIcon.png" alt="X/Twitter" class="homeFooter_icon"></a>
          <a href="#"><img src="src/assets/icons/facebookIcon.png" alt="Facebook" class="homeFooter_icon"></a>
          <a href="#"><img src="src/assets/icons/instagramIcon.png" alt="Instagram" class="homeFooter_icon"></a>
        </div>
      </div>

      <div class="homeFooter_columns">
        <div class="homeFooter_col">
          <h4 class="homeFooter_heading">Shop</h4>
          <a href="#">Coffee Makers</a>
          <a href="#">Beverages</a>
          <a href="#">Iced</a>

          <h4 class="homeFooter_heading homeFooter_heading--spaced">Orders</h4>
          <a href="#">Track Your Order</a>
          <a href="#">Returns</a>
          <a href="#">Auto Delivery Orders</a>
        </div>

        <div class="homeFooter_col">
          <h4 class="homeFooter_heading">Helpful Info</h4>
          <a href="#">Register Your Appliance</a>
          <a href="#">Support</a>
          <a href="#">Product Recall</a>
          <a href="#">Business Solution</a>
          <a href="#">Site Map</a>
          <a href="#">Contact Us</a>
          <a href="#">CA Notice at Collection</a>
          <a href="#">Do Not Sell or Share My Personal Information</a>
          <a href="#">Keurig Perks Terms and Conditions</a>
        </div>

        <div class="homeFooter_col">
          <h4 class="homeFooter_heading">About Us</h4>
          <a href="#">About Us</a>
          <a href="#">News</a>
          <a href="#">Careers</a>
          <a href="#">Sustainability</a>
          <a href="#">Accepted Payment</a>
        </div>

        <div class="homeFooter_col">
          <h4 class="homeFooter_heading">Join Our Mailing List</h4>
          <p class="homeFooter_mailingTxt">Stay up-to-date with the latest news and new arrivals direct to your inbox.</p>
          <div class="homeFooter_signup">
            <input type="email" placeholder="Your email">
            <button>Sign Up</button>
          </div>

          <h4 class="homeFooter_heading homeFooter_heading--spaced">Select Country</h4>
          <div class="homeFooter_countryWrap">
            <img src="src/assets/icons/usFlagIcon.png" alt="US Flag" class="homeFooter_flag">
            <select class="homeFooter_country">
            <option>United States</option>
              <option>Canada</option>
            </select>
          </div>
        </div>
      </div>

      <div class="homeFooter_bottom">
        <p>© 2026 Keurig Green Mountain, Inc. - All Rights Reserved
          <a href="#">Terms of Use</a> · <a href="#">Privacy Policy</a> · <a href="#">Modern Slavery Act</a>
        </p>
        <p class="homeFooter_trademark">All trademarks are the property of their respective owners, used with permission.</p>
      </div>
    </footer>
    `;
}
