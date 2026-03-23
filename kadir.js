const recipe = {
  name: "Waffel",
  portion: 1,
  ingredients: {
    Ei: 3,
    Zucker: 125,
    Vanillezucker: 1,
    Margarine: 125,
    Backpulver: 1,
    Mehl: 250,
    Milch: 250,
    Salz: 1,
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
    Ei: (recipe.ingredients.Ei / recipe.portion) * newPortion,
    Zucker: (recipe.ingredients.Zucker / recipe.portion) * newPortion,
    Vanillezucker:
      (recipe.ingredients.Vanillezucker / recipe.portion) * newPortion,
    Margarine: (recipe.ingredients.Margarine / recipe.portion) * newPortion,
    Backpulver: (recipe.ingredients.Backpulver / recipe.portion) * newPortion,
    Mehl: (recipe.ingredients.Mehl / recipe.portion) * newPortion,
    Milch: (recipe.ingredients.Milch / recipe.portion) * newPortion,
    Salz: (recipe.ingredients.Salz / recipe.portion) * newPortion,
  };
  document.getElementById("EierAmount").innerText =
    newAmount.Ei.toFixed(0) + " Stück";
  document.getElementById("ZuckerAmount").innerText =
    newAmount.Zucker.toFixed(0) + " g";
  document.getElementById("VanillezuckerAmount").innerText =
    newAmount.Vanillezucker.toFixed(0) + " Pck.";
  document.getElementById("MargarineAmount").innerText =
    newAmount.Margarine.toFixed(0) + " g";
  document.getElementById("BackpulverAmount").innerText =
    newAmount.Backpulver.toFixed(0) + " Pck.";
  document.getElementById("MehlAmount").innerText =
    newAmount.Mehl.toFixed(0) + " g";
  document.getElementById("MilchAmount").innerText =
    newAmount.Milch.toFixed(0) + " ml";
  document.getElementById("SalzAmount").innerText =
    newAmount.Salz.toFixed(0) + " g";
}

function handleSubmit() {
  calcIngredient();
}

document.getElementById("submitButton").addEventListener("click", handleSubmit);

calcIngredient();
