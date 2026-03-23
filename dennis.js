const recipe = {
  name: "Nudeln",
  portion: 1,
  ingredients: {
    Butter: 1,
    BioZitronen: 1,
    süßeSahne: 150,
    SalzPfeffer: 5,
    Parmesan: 30,
    Tagliatelle: 200,
    Pinienkerne: 25,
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
    Butter: (recipe.ingredients.Butter / recipe.portion) * newPortion,
    BioZitronen: (recipe.ingredients.BioZitronen / recipe.portion) * newPortion,
    süßeSahne: (recipe.ingredients.süßeSahne / recipe.portion) * newPortion,
    SalzPfeffer: (recipe.ingredients.SalzPfeffer / recipe.portion) * newPortion,
    Parmesan: (recipe.ingredients.Parmesan / recipe.portion) * newPortion,
    Tagliatelle: (recipe.ingredients.Tagliatelle / recipe.portion) * newPortion,
    Pinienkerne: (recipe.ingredients.Pinienkerne / recipe.portion) * newPortion,
  };
  document.getElementById("ButterAmount").innerText =
    newAmount.Butter.toFixed(0) + " stck";
  document.getElementById("BioZitronenAmount").innerText =
    newAmount.BioZitronen.toFixed(0) + " stck";
  document.getElementById("süßeSahneAmount").innerText =
    newAmount.süßeSahne.toFixed(0) + " g";
  document.getElementById("SalzPfefferAmount").innerText =
    newAmount.SalzPfeffer.toFixed(0) + " g";
  document.getElementById("ParmesanAmount").innerText =
    newAmount.Parmesan.toFixed(0) + " g";
  document.getElementById("TagliatelleAmount").innerText =
    newAmount.Tagliatelle.toFixed(0) + " g";
  document.getElementById("PinienkerneAmount").innerText =
    newAmount.Pinienkerne.toFixed(0) + " g";
}

function handleSubmit() {
  calcIngredient();
}

document.getElementById("submitButton").addEventListener("click", handleSubmit);

calcIngredient();
