const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipeContainer = document.getElementById("recipeContainer");

searchBtn.addEventListener("click", searchRecipes);

searchInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchRecipes();
    }
});

function searchRecipes() {

    const recipeName = searchInput.value.trim();

    if (!recipeName) {
        alert("Enter recipe name");
        return;
    }

    recipeContainer.innerHTML =
    
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeName}`)
        .then(response => response.json())
        .then(data => {
            recipeContainer.innerHTML = "";

            if (!data.meals) {
                recipeContainer.innerHTML =
                    "<h3 class='text-danger text-center'>No Recipe Found</h3>";
                return;
            }
            data.meals.forEach(meal => {
                recipeContainer.innerHTML += `
                    <div class="col-md-4 mb-4">
                        <div class="card recipe-card h-100 bg-dark text-light ">

                            <img
                                src="${meal.strMealThumb}"
                                class="card-img-top recipe-img"
                                alt="${meal.strMeal}">

                            <div class="card-body text-center">

                                <h5 class="card-title">
                                    ${meal.strMeal}
                                </h5>

                                <button
                                    class="btn btn-warning viewRecipeBtn fw-bold mt-auto"
                                    data-id="${meal.idMeal}">
                                    View Recipe<i class="bi bi-arrow-right"></i>
                                </button>

                            </div>

                        </div>
                    </div>
                `;
            });

            addViewButtons();
        })
        .catch(error => {
            console.log(error);

            recipeContainer.innerHTML =
                "<h3 class='text-danger text-center'>Something went wrong!</h3>";
        });
}

function addViewButtons() {

    const buttons = document.querySelectorAll(".viewRecipeBtn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const mealId = button.dataset.id;

            showRecipeDetails(mealId);

        });

    });

}

function showRecipeDetails(mealId) {

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        .then(response => response.json())
        .then(data => {

            const meal = data.meals[0];

            let ingredients = "";

            for (let i = 1; i <= 20; i++) {

                const ingredient = meal[`strIngredient${i}`];
                const measure = meal[`strMeasure${i}`];

                if (ingredient && ingredient.trim() !== "") {

                    ingredients += `
                        <li class="list-group-item bg-dark text-light border-secondary-subtle">
                            ${ingredient} - ${measure}
                        </li>
                    `;
                }
            }

            recipeContainer.innerHTML = `
                <div class="col-12 ">

                    <div class="card p-4 bg-dark text-light">

                        <h2 class="mb-3">${meal.strMeal}</h2>

                        <img
                            src="${meal.strMealThumb}"
                            class="img-fluid rounded mb-3"
                            style="max-width:400px;">
                        
                          <div class="bg-dark text-light p-3 rounded-3 mb-3">
    
                       <h4 class="mb-3">Ingredients</h4>

                   <ul class="list-group list-group-flush">
                         ${ingredients}
                         </ul>
    
                        </div>
                        
                        

                        <h4>Instructions</h4>

                        <p>${meal.strInstructions}</p>

                        <button
                            class="btn btn-warning"
                            onclick="searchRecipes()">
                            Back
                        </button>

                    </div>

                </div>
            `;
        })
        .catch(error => {
            console.log(error);
        });
}