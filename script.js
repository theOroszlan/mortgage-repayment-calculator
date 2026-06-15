const form = document.querySelector("form");
const inputs = form.querySelectorAll("input");
const amount = document.getElementById("amount");
const term = document.getElementById("term");
const rate = document.getElementById("rate");
const resultsEmpty = document.querySelector(".results-empty");
const results = document.querySelector(".results");
const clearBtn = document.querySelector(".clear-btn");

clearBtn.addEventListener("click", () => {
  let errorElements = document.querySelectorAll(".error-message");
  errorElements.forEach((errorEl) => {
    errorEl.textContent = "";
  });
  form.reset();
  resultsEmpty.style.display = "flex";
  results.style.display = "none";
});

const textInputs = form.querySelectorAll("input[type=text]");
textInputs.forEach((input) => {
  input.addEventListener("beforeinput", (event) => {
    if (event.data === null) return;

    if (!/^[\d.]$/.test(event.data)) {
      event.preventDefault();
    }

    if (event.data === ".") {
      if (/\./.test(input.value)) {
        event.preventDefault();
      }
    }
  });
});

function validateInput(input) {
  let errorElement = input
    .closest(".form-group")
    .querySelector(".error-message");

  if (!input.validity.valid) {
    errorElement.textContent = "This field is required";
    return false;
  }

  errorElement.textContent = "";
  return true;
}

inputs.forEach((input) => {
  input.addEventListener("blur", () => {
    validateInput(input);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;

  inputs.forEach((input) => {
    isValid = validateInput(input);
  });
});
