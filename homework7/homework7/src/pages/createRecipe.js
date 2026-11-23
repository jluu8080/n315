export default function createRecipe()
{
    return `
      <section class="createRecipePage">
        <p class="header">Hey Michael, create your recipe!</p>

        <div class="inputFields">
          <div class="recipeImg">
            <p>Add Recipe Image</p>

            <button class="attachFileBtn">Attach File</button>
          </div>

          <div class="recipeNameContainer">
            <p>Recipe Name:</p>
            <input type="text" name="Recipe Name" id="recipeNameInput">
          </div>

          <div class="recipeDescContainer">
            <p>Recipe Description:</p>

            <input type="text" name="Recipe Desc" id="recipeDescInput">
          </div>

          <div class="recipeTimeContainer">
            <p>Recipe Total (Prep & Cook) Time:</p>

            <input type="text" name="Recipe Time" id="recipeTimeInput">
          </div>

          <div class="recipeServingContainer">
            <p>Recipe Serving Size:</p>

            <input type="text" name="Recipe Serving" id="recipeServingInput">
          </div>

          <div class="recipeIngredientsContainer">
            <p>Enter Ingredients:</p>

            <div class="ingredientsList">
              <input type="text" name="Ingredient" class="ingredientInput" placeholder="Ingredient #1">

              <input type="text" name="Ingredient" class="ingredientInput" placeholder="Ingredient #2">

              <input type="text" name="Ingredient" class="ingredientInput" placeholder="Ingredient #3">

              <button class="addIngredientBtn">+</button>
            </div>
          </div>

          <div class="recipeInstructionsContainer">
            <p>Enter Instructions:</p>

            <div class="ingredientsList">
              <input type="text" name="Instruction" class="instructionInput" placeholder="Instruction #1">

              <input type="text" name="Instruction" class="instructionInput" placeholder="Instruction #2">

              <input type="text" name="Instruction" class="instructionInput" placeholder="Instruction #3">

              <button class="addInstructionBtn">+</button>
            </div>
          </div>

          <button class="createRecipeBtn">Create Recipe</button>
        </div>
      </section>
    `;
}