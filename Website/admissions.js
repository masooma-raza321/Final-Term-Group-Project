const form = document.getElementById("inquiry");
const confirmation = document.getElementById("confirmation");

function checkField(field) {
  const value = field.value.trim();
  let message = "";

  if (!value) {
    message = "Please complete this field.";
  } else if (field.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = "Enter an email address such as name@example.com.";
  } else if (field.id === "mobile" && !/^(?:03|\+923|00923)[0-9]{9}$/.test(value.replace(/[ ()-]/g, ""))) {
    message = "Enter a Pakistani mobile number starting with 03, +923, or 00923.";
  }

  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmation.textContent = "";

  const fields = form.querySelectorAll("input, select, textarea");
  let firstInvalid = null;
  for (const field of fields) {
    if (!checkField(field) && !firstInvalid) {
      firstInvalid = field;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  form.reset();
  confirmation.textContent = "Your inquiry passed validation. Thank you for trying the demo.";
});

form.addEventListener("input", (event) => {
  const field = event.target;
  confirmation.textContent = "";
  if (field.getAttribute("aria-invalid") === "true") {
    checkField(field);
  }
});
