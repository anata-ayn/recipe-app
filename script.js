fetch('https://dummyjson.com/recipes')
.then(response => response.json())
.then(data => {

let recipes = data.recipes
let output = ""

recipes.forEach(recipe => {

output += `
<div class="card">

<h2>${recipe.name}</h2>

<img src="${recipe.image}" width="250">

<p><b>ID :</b> ${recipe.id}</p>
<p><b>Cuisine :</b> ${recipe.cuisine}</p>
<p><b>Difficulty :</b> ${recipe.difficulty}</p>
<p><b>Rating :</b> ⭐ ${recipe.rating}</p>

<p><b>Prep Time :</b> ${recipe.prepTimeMinutes} minutes</p>
<p><b>Cook Time :</b> ${recipe.cookTimeMinutes} minutes</p>

<h3>Ingredients</h3>
<ul>
${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
</ul>

<h3>Instructions</h3>
<ol>
${recipe.instructions.map(step => `<li>${step}</li>`).join("")}
</ol>

</div>
`

})

document.getElementById("recipes").innerHTML = output

})