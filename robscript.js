const recipe = {
  name: "Spaghetti",
  portion: 1,
  ingredients: {
    spaghetti: 100,
    hackfleisch: 150,
    tomaten: 100,
    zwiebel: 30,
    olivenoil: 8,
    knoblauch: 3,
  },
};

const maxPortion = 20;

function calcIngredient() {
  const portionInput = document.getElementById("Portion");
  const newPortion = parseInt(portionInput.value, 10);

  if (isNaN(newPortion) || newPortion <= 0) {
    portionInput.setCustomValidity("Please enter a positive number.");
    portionInput.reportValidity();
    return;
  } else if (newPortion > maxPortion) {
    portionInput.setCustomValidity(
      `The maximum portion you can make is ${maxPortion}.`
    );
    portionInput.reportValidity();
    return;
  } else {
    portionInput.setCustomValidity("");
  }

  const newAmount = {
    spaghetti: (recipe.ingredients.spaghetti / recipe.portion) * newPortion,
    hackfleisch: (recipe.ingredients.hackfleisch / recipe.portion) * newPortion,
    tomaten: (recipe.ingredients.tomaten / recipe.portion) * newPortion,
    zwiebel: (recipe.ingredients.zwiebel / recipe.portion) * newPortion,
    olivenoil: (recipe.ingredients.olivenoil / recipe.portion) * newPortion,
    knoblauch: (recipe.ingredients.knoblauch / recipe.portion) * newPortion,
  };
  document.getElementById("spaghettiAmount").innerText =
    newAmount.spaghetti.toFixed(0) + " g";
  document.getElementById("hackAmount").innerText =
    newAmount.hackfleisch.toFixed(0) + " g";
  document.getElementById("tomAmount").innerText =
    newAmount.tomaten.toFixed(0) + " g";
  document.getElementById("zwiebelAmount").innerText =
    newAmount.zwiebel.toFixed(0) + " g";
  document.getElementById("olivenoilAmount").innerText =
    newAmount.olivenoil.toFixed(0) + " g";
  document.getElementById("knobAmount").innerText =
    newAmount.knoblauch.toFixed(0) + " g";
}

function handleSubmit() {
  calcIngredient();
}

document.getElementById("submitButton").addEventListener("click", handleSubmit);

calcIngredient();
