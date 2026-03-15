// User Data assignment - Personlig data dashbord

// recipe logic:
let recipes = []

function addRecipe(title, category, cookingTime, diffulty) {

    let recipeTemplate = {
        title: title,
        category: category,
        cookingTime: cookingTime,
        isDifficult: diffulty
        }

    recipes.push(recipeTemplate)
}

// dom elements:
let titleElement = document.getElementById("title") // input title
let categoryElement = document.getElementById("category") // input category
let cookingTimeElement = document.getElementById("cookingTime") // input cookingTime
let isDifficultElement = document.getElementById("isDifficult") // input diffulty
let savedRecipesContainer = document.getElementById("saved-recipes") // div

let buttonAddRecipe = document.getElementById("btn-add-recipe") // button 

let testElement = document.createElement("p")
testElement.textContent = "hei"

savedRecipesContainer.appendChild(testElement)


buttonAddRecipe.addEventListener("click", () => {
    
    // add recipe to the array
    addRecipe(titleElement.value, 
        categoryElement.value, 
        cookingTimeElement.value, 
        isDifficult.checked)

    // add the recipe to the Saved recipies div:
    // 1. Create a paragraph element
    let element = document.createElement("p")
    // 2. Set the text of the paragraph to the recipe  
    element.textContent = 
    `${titleElement.value} 
    ${categoryElement.value} 
    ${cookingTimeElement.value} 
    ${isDifficult.checked} `
    
    // 3. append the element to the div
    savedRecipesContainer.appendChild(element)

    console.log(isDifficultElement.checked)
    console.log(recipes)
})
