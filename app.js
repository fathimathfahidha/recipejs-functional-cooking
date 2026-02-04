const RecipeApp = (() => {
  console.log("RecipeApp initializing...");

  /* =========================
     Recipe Data
  ========================= */

  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description:
        "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
      category: "pasta",
      ingredients: [
        "Spaghetti",
        "Eggs",
        "Parmesan cheese",
        "Pancetta",
        "Black pepper",
        "Salt"
      ],
      steps: [
        "Boil water and cook spaghetti",
        {
          text: "Prepare sauce",
          substeps: [
            "Heat pan",
            "Cook pancetta",
            {
              text: "Mix eggs and cheese",
              substeps: ["Crack eggs", "Add cheese", "Whisk well"]
            }
          ]
        },
        "Combine pasta and sauce",
        "Serve hot"
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description:
        "Tender chicken pieces in a creamy, spiced tomato sauce.",
      category: "curry",
      ingredients: [
        "Chicken",
        "Yogurt",
        "Tomatoes",
        "Spices",
        "Cream",
        "Onion"
      ],
      steps: [
        "Marinate chicken",
        "Cook chicken",
        {
          text: "Prepare sauce",
          substeps: [
            "Cook onions",
            "Add spices",
            "Add tomatoes"
          ]
        },
        "Combine chicken and sauce",
        "Simmer and serve"
      ]
    },
    {
      id: 3,
      title: "Homemade Croissants",
      time: 180,
      difficulty: "hard",
      description:
        "Buttery, flaky French pastries that require patience but deliver amazing results.",
      category: "baking",
      ingredients: [
        "Flour",
        "Butter",
        "Milk",
        "Sugar",
        "Yeast",
        "Salt"
      ],
      steps: [
        "Prepare dough",
        "Chill dough",
        "Fold butter into dough",
        "Roll and fold multiple times",
        "Shape croissants",
        "Bake until golden"
      ]
    },
    {
      id: 4,
      title: "Greek Salad",
      time: 15,
      difficulty: "easy",
      description:
        "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
      category: "salad",
      ingredients: [
        "Cucumber",
        "Tomato",
        "Onion",
        "Feta cheese",
        "Olives",
        "Olive oil"
      ],
      steps: [
        "Chop vegetables",
        "Add olives and feta",
        "Drizzle olive oil",
        "Toss gently",
        "Serve fresh"
      ]
    },
    {
      id: 5,
      title: "Beef Wellington",
      time: 120,
      difficulty: "hard",
      description:
        "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
      category: "meat",
      ingredients: [
        "Beef fillet",
        "Mushrooms",
        "Puff pastry",
        "Mustard",
        "Egg yolk"
      ],
      steps: [
        "Sear beef",
        {
          text: "Prepare mushroom duxelles",
          substeps: [
            "Chop mushrooms",
            "Cook until dry"
          ]
        },
        "Wrap beef in pastry",
        "Bake until cooked",
        "Rest and slice"
      ]
    },
    {
      id: 6,
      title: "Vegetable Stir Fry",
      time: 20,
      difficulty: "easy",
      description:
        "Colorful mixed vegetables cooked quickly in a savory sauce.",
      category: "vegetarian",
      ingredients: [
        "Broccoli",
        "Carrot",
        "Capsicum",
        "Soy sauce",
        "Garlic"
      ],
      steps: [
        "Heat pan",
        "Add vegetables",
        "Stir fry quickly",
        "Add sauce",
        "Serve hot"
      ]
    },
    {
      id: 7,
      title: "Pad Thai",
      time: 30,
      difficulty: "medium",
      description:
        "Thai stir-fried rice noodles with shrimp, peanuts, and tamarind sauce.",
      category: "noodles",
      ingredients: [
        "Rice noodles",
        "Shrimp",
        "Peanuts",
        "Eggs",
        "Tamarind sauce"
      ],
      steps: [
        "Soak noodles",
        "Cook shrimp",
        "Add eggs",
        "Add noodles and sauce",
        "Garnish and serve"
      ]
    },
    {
      id: 8,
      title: "Margherita Pizza",
      time: 60,
      difficulty: "medium",
      description:
        "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
      category: "pizza",
      ingredients: [
        "Pizza dough",
        "Tomato sauce",
        "Mozzarella",
        "Basil",
        "Olive oil"
      ],
      steps: [
        "Prepare dough",
        "Spread sauce",
        "Add cheese",
        "Bake pizza",
        "Garnish with basil"
      ]
    }
  ];

  /* =========================
     State
  ========================= */

  let currentFilter = "all";
  let currentSort = "none";

  /* =========================
     DOM Selections
  ========================= */

  const recipeContainer = document.querySelector("#recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");

  /* =========================
     Recursive Steps Renderer
  ========================= */

  const renderSteps = (steps, level = 0) => {
    return `
      <ol class="step-level-${level}">
        ${steps
          .map(step => {
            if (typeof step === "string") {
              return `<li>${step}</li>`;
            }
            return `
              <li>
                ${step.text}
                ${renderSteps(step.substeps, level + 1)}
              </li>
            `;
          })
          .join("")}
      </ol>
    `;
  };

  const createStepsHTML = (steps) =>
    `<div class="steps-list">${renderSteps(steps)}</div>`;

  /* =========================
     Rendering
  ========================= */

  const createRecipeCard = (recipe) => `
    <div class="recipe-card" data-recipe-id="${recipe.id}">
      <h3>${recipe.title}</h3>

      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>

      <p>${recipe.description}</p>

      <button class="toggle-btn" data-toggle="steps">Show Steps</button>
      <button class="toggle-btn" data-toggle="ingredients">Show Ingredients</button>

      <div class="steps-container">
        ${createStepsHTML(recipe.steps)}
      </div>

      <div class="ingredients-container">
        <ul>
          ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const renderRecipes = (list) => {
    recipeContainer.innerHTML = list.map(createRecipeCard).join("");
  };

  /* =========================
     Filter & Sort
  ========================= */

  const applyFilter = (list, filter) => {
    if (["easy", "medium", "hard"].includes(filter))
      return list.filter(r => r.difficulty === filter);
    if (filter === "quick") return list.filter(r => r.time <= 30);
    return list;
  };

  const applySort = (list, sort) => {
    if (sort === "name")
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "time")
      return [...list].sort((a, b) => a.time - b.time);
    return list;
  };

  const updateDisplay = () => {
    let result = applyFilter(recipes, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
  };

  /* =========================
     Toggle (Event Delegation)
  ========================= */

  const handleToggleClick = (e) => {
    if (!e.target.classList.contains("toggle-btn")) return;

    const card = e.target.closest(".recipe-card");
    const type = e.target.dataset.toggle;
    const container = card.querySelector(`.${type}-container`);

    container.classList.toggle("visible");

    e.target.textContent = container.classList.contains("visible")
      ? `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`
      : `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`;
  };

  /* =========================
     Event Listeners
  ========================= */

  filterButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      updateDisplay();
    })
  );

  sortButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      updateDisplay();
    })
  );

  recipeContainer.addEventListener("click", handleToggleClick);

  console.log("Event listeners attached!");
  console.log("RecipeApp ready!");

  return {
    init: updateDisplay,
    updateDisplay
  };
})();

RecipeApp.init();
