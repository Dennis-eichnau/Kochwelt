const recipe = {
  name: "Salad Nice",
  portion: 1,
  ingredients: {
    salad: 100,
    tuna: 50,
    ei: 50,
    fisolen: 100,
    oliveoil: 10,
    saltpepper: 5,
  },
};

const recipe2 = {
  name: "Spaghetti Bolo",
  portion: 1,
  ingredients: {
    spaghetti: 100,
    hackfleisch: 150,
    tomaten: 100,
    zwiebel: 25,
    knoblauch: 3,
    oliveoil: 8,
  },
};

function calcIngredient() {
  const newPortion = document.getElementById("Portion").value;

  const newAmount = {
    salad: (recipe.ingredients.salad / recipe.portion) * newPortion,
    tuna: (recipe.ingredients.tuna / recipe.portion) * newPortion,
    spaghetti: (recipe2.ingredients.spaghetti / recipe2.portion) * newPortion,
    hackfleisch: (recipe2.ingredients.hackfleisch / recipe2.portion) * newPortion,
    tomaten: (recipe2.ingredients.tomaten / recipe2.portion) * newPortion,
    zwiebel: (recipe2.ingredients.zwiebel / recipe2.portion) * newPortion,
    knoblauch: (recipe2.ingredients.knoblauch / recipe2.portion) * newPortion,
    oliveoil: (recipe2.ingredients.oliveoil / recipe2.portion) * newPortion,
  };
  document.getElementById("saladAmount").innerText =
    newAmount.salad.toFixed(0) + "g";
  document.getElementById("tunaAmount").innerText =
    newAmount.tuna.toFixed(0) + "g";
  document.getElementById("spaghettiAmount").innerText =
    newAmount.spaghetti.toFixed(0) + "g";
  document.getElementById("hackAmount").innerText =
    newAmount.hackfleisch.toFixed(0) + "g";
  document.getElementById("tomAmount").innerText =
    newAmount.tomaten.toFixed(0) + "g";
  document.getElementById("zwiebelAmount").innerText =
    newAmount.zwiebel.toFixed(0) + "g";
  document.getElementById("oliveoilAmount").innerText =
    newAmount.oliveoil.toFixed(0) + "ml";
  document.getElementById("knobAmount").innerText =
    newAmount.knoblauch.toFixed(0) + "g";
}

function handleSubmit(){
  calcIngredient();
}

document.getElementById("submitButton").addEventListener("click", handleSubmit);

calcIngredient();
