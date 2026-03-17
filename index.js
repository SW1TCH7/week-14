const containerElement = document.querySelector('.container');
getRandomRecipe();

async function getRandomRecipe() {
    const response = await fetch('https://week11-tf9n.onrender.com/random');
    const recipe = await response.json();
    const recipeName = recipe.recipe.recipename;
    const imageUrl = recipe.recipe.imageurl;
    const recipeImage = document.createElement('img');
    const recipeNameTitle = document.createElement('h2');
    const recipeInstructions = recipe.recipe.instructions;
    const ingredientsArray = recipe.ingredients;
    const instructionsBlock = document.createElement('p');
    const ingredientsList = document.createElement('ul');

    ingredientsArray.forEach(ingredient => {
        const ingredientLIElement = document.createElement('li');
        ingredientLIElement.innerHTML = ingredient;
        ingredientsList.appendChild(ingredientLIElement);
    });

    recipeNameTitle.innerHTML = recipeName;
    recipeImage.src = imageUrl;
    instructionsBlock.innerHTML = recipeInstructions;

    const footer = document.createElement('footer');
    footer.innerHTML = '&#169 2026 RKE143 KRL tudengi veebileht';

    containerElement.appendChild(recipeNameTitle);
    containerElement.appendChild(recipeImage);
    containerElement.appendChild(ingredientsList);
    containerElement.appendChild(instructionsBlock);
    containerElement.appendChild(footer);
} 