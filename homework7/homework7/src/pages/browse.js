export default function Browse()
{
    return `
      <section class="browsePage">
        <div class="recipeHeader">
          <p>Recipes: Try some today!</p>
        </div>

        <div class="recipesContainer">
          <div class="recipeCard">
            <div class="recipeCard_img pizza"></div>

            <!-- Supreme Pizza -->
            <div class="recipeInfo">
              <p id="recipeName">Supreme Pizza</p>

              <p class="recipeDesc">Make pizza night super duper out of this world with homemade pizza. This recipe is supreme with vegetables and two types of meat. Yum!</p>

              <div class="recipeTime">
                <div class="clockIcon"></div>

                <p class="time">1h 24min</p>
              </div>

              <div class="recipeServings">
                <div class="servingIcon"></div>
                
                <p class="servings">4 Servings</p>
              </div>
            </div>
          </div>

          <!-- Classic Burger -->
          <div class="recipeCard">
            <div class="recipeCard_img burger"></div>

              <div class="recipeInfo">
                <p id="recipeName">Classic Burger</p>

                <p class="recipeDesc">Sink your teeth into a delicious  restaurant-style, hamburger recipe made from lean beef. Skip the prepackaged patties and take the extra time to craft up your own, and that little extra effort will be worth it.</p>

                <div class="recipeTime">
                  <div class="clockIcon"></div>

                  <p class="time">30 min</p>
                </div>

                <div class="recipeServings">
                  <div class="servingIcon"></div>
                  
                  <p class="servings">4 Servings</p>
                </div>
              </div>
          </div>

          <!-- Chicken Biryani -->
          <div class="recipeCard">
            <div class="recipeCard_img chickenBiryani"></div>

            <div class="recipeInfo">
              <p id="recipeName">Chicken Biryani</p>

              <p class="recipeDesc">Chicken Biryani is a bold and flavorful Indian dish with crazy tender bites of chicken with bell peppers in a deliciously spiced and fragrant rice.</p>

              <div class="recipeTime">
                <div class="clockIcon"></div>

                <p class="time">1h 15min</p>
              </div>

              <div class="recipeServings">
                <div class="servingIcon"></div>
                
                <p class="servings">6 Servings</p>
              </div>
            </div>
          </div>

          <!-- chChowMein -->
          <div class="recipeCard">
            <div class="recipeCard_img chChowMein"></div>

            <div class="recipeInfo">
              <p id="recipeName">Ch. Chow Mein</p>

              <p class="recipeDesc">A great Chow Mein comes down to the sauce - it takes more than just soy sauce and sugar! Jam packed with a surprising amount of hidden vegetables, customize this Chicken Chow Mein recipe using your protein of choice!</p>

              <div class="recipeTime">
                <div class="clockIcon"></div>

                <p class="time">20min</p>
              </div>

              <div class="recipeServings">
                <div class="servingIcon"></div>
                
                <p class="servings">4 Servings</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
}