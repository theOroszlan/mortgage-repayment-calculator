const form = document.querySelector("form");
const inputs = form.querySelectorAll("input");
const amount = document.getElementById("amount");
const term = document.getElementById("term");
const rate = document.getElementById("rate");
const monthlyAmount = document.getElementById("monthly-amount");
const totalAmount = document.getElementById("Total-amount");
const monthlyText = document.querySelector(".results-monthly-text");
const totalText = document.querySelector(".results-total-text");
const resultsEmpty = document.querySelector(".results-empty");
const results = document.querySelector(".results");
const clearBtn = document.querySelector(".clear-btn");

function calculateMonthlyRepayment(mortgageAmount, term, rate) {
  mortgageAmount = Number(mortgageAmount);
  term = Number(term);
  rate = Number(rate);

  const monthlyRate = rate / 100 / 12;
  const numPayments = term * 12;

  if (monthlyRate === 0) {
    return mortgageAmount / numPayments;
  }

  return (
    (mortgageAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
    (Math.pow(1 + monthlyRate, numPayments) - 1)
  );
}

function calculateTotalRepayment(mortgageAmount, term, rate) {
  const monthlyRepayment = calculateMonthlyRepayment(
    mortgageAmount,
    term,
    rate,
  );

  return monthlyRepayment * Number(term) * 12;
}

function calculateMonthlyInterest(mortgageAmount, rate) {
  const monthlyRate = Number(rate) / 100 / 12;

  return Number(mortgageAmount) * monthlyRate;
}

function calculateTotalInterest(mortgageAmount, term, rate) {
  const monthlyRepayment = calculateMonthlyInterest(mortgageAmount, rate);

  return monthlyRepayment * Number(term) * 12;
}

function setAmount(amountType, amount) {
  amountType.innerHTML = "";
  amountType.innerHTML = `&pound; ${amount.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function setResultsText(type, str) {
  type.textContent = str;
}

function validateInput(input) {
  let errorElement = input
    .closest(".form-group")
    .querySelector(".error-message");

  if (!input.validity.valid) {
    errorElement.textContent = "This field is required";
    return false;
  }

  const value = Number(input.value);
  const inputGroup = input.parentElement;

  if (input.id === amount.id) {
    if (value > 1000000) {
      errorElement.textContent = "Mortgage amount must be less than 1 million";
      inputGroup.classList.add("custom-invalid");
      return false;
    }
  }

  if (input.id === term.id) {
    if (value < 1 || value > 50) {
      errorElement.textContent = "Mortgage term must be between 1 and 50 years";
      inputGroup.classList.add("custom-invalid");
      return false;
    }
  }

  if (input.id === rate.id) {
    if (value > 30) {
      errorElement.textContent = "Interest rate must be less than 30";
      inputGroup.classList.add("custom-invalid");
      return false;
    }
  }

  errorElement.textContent = "";
  inputGroup.classList.remove("custom-invalid");
  return true;
}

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

    if (/^\d$/.test(event.data)) {
      if (/\.\d{2}$/.test(input.value)) {
        event.preventDefault();
      }
    }
  });
});

clearBtn.addEventListener("click", () => {
  let errorElements = document.querySelectorAll(".error-message");
  errorElements.forEach((errorEl) => {
    errorEl.textContent = "";
  });
  const InvalidInputGroup = document.querySelectorAll(".custom-invalid");
  InvalidInputGroup.forEach((inputGroup) => {
    inputGroup.classList.remove("custom-invalid");
  });
  form.reset();
  setResultsText(monthlyText, "");
  setResultsText(totalText, "");
  setAmount(monthlyAmount, "");
  setAmount(totalAmount, "");

  resultsEmpty.style.display = "flex";
  results.style.display = "none";
});

inputs.forEach((input) => {
  input.addEventListener("blur", () => {
    validateInput(input);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;

  inputs.forEach((input) => {
    if (!validateInput(input)) {
      isValid = false;
    }
  });

  if (!isValid) return;

  const mortgageType = document.querySelector(
    'input[name="mortgage-type"]:checked',
  );

  if (mortgageType.value === "Repayment") {
    setAmount(
      monthlyAmount,
      calculateMonthlyRepayment(amount.value, term.value, rate.value),
    );
    setAmount(
      totalAmount,
      calculateTotalRepayment(amount.value, term.value, rate.value),
    );
    setResultsText(monthlyText, "Your monthly repayments");
    setResultsText(totalText, "Total you'll repay over the term");

    resultsEmpty.style.display = "none";
    results.style.display = "flex";
  }

  if (mortgageType.value === "Interest Only") {
    setAmount(
      monthlyAmount,
      calculateMonthlyInterest(amount.value, rate.value),
    );
    setAmount(
      totalAmount,
      calculateTotalInterest(amount.value, term.value, rate.value),
    );
    setResultsText(monthlyText, "Your monthly interests");
    setResultsText(totalText, "Your total interest over the term");

    resultsEmpty.style.display = "none";
    results.style.display = "flex";
  }
});
