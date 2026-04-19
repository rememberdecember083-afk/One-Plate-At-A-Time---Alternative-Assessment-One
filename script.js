function validateForm() {

  // CLEAR ERRORS
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("birthError").innerHTML = "";
  document.getElementById("sexError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("userError").innerHTML = "";
  document.getElementById("passError").innerHTML = "";
  document.getElementById("confirmError").innerHTML = "";
  document.getElementById("helpError").innerHTML = "";
  document.getElementById("causeError").innerHTML = "";
  document.getElementById("freqError").innerHTML = "";
  document.getElementById("successMessage").innerHTML = "";

  let isValid = true;

  // =========================
  // PERSONAL INFORMATION
  // =========================

  let name = document.getElementById("fullName").value.trim();
  if (name.length < 2) {
    document.getElementById("nameError").innerHTML = "Enter at least 2 characters.";
    isValid = false;
  }

  let birthdate = document.getElementById("birthdate").value;
  if (birthdate === "") {
    document.getElementById("birthError").innerHTML = "Birthdate required.";
    isValid = false;
  } else {
    let age = new Date().getFullYear() - new Date(birthdate).getFullYear();
    if (age < 13) {
      document.getElementById("birthError").innerHTML = "You must be 13+.";
      isValid = false;
    }
  }

  let sex = document.getElementsByName("sex");
  let selectedSex = false;
  for (let i = 0; i < sex.length; i++) {
    if (sex[i].checked) {
      selectedSex = true;
    }
  }
  if (!selectedSex) {
    document.getElementById("sexError").innerHTML = "Select your sex.";
    isValid = false;
  }

  let email = document.getElementById("email").value;
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerHTML = "Invalid email.";
    isValid = false;
  }

  // =========================
  // ACCOUNT DETAILS
  // =========================

  let username = document.getElementById("username").value;
  let userRegex = /^[A-Za-z0-9]{8,20}$/;
  if (!userRegex.test(username)) {
    document.getElementById("userError").innerHTML =
      "8–20 chars, letters & numbers only.";
    isValid = false;
  }
  if (username.length < 8 || username.length > 20) {
  document.getElementById("userError").innerHTML = "Username must be 8–20 characters.";
  isValid = false;
}

if (!/^[A-Za-z0-9]+$/.test(username)) {
  document.getElementById("userError").innerHTML = "Username must contain only letters and numbers.";
  isValid = false;
}

  let password = document.getElementById("password").value;
  let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;
  if (!passRegex.test(password)) {
    document.getElementById("passError").innerHTML =
      "Min 10 chars with upper, lower, number.";
    isValid = false;
  }

  let confirmPassword = document.getElementById("confirmPassword").value;
  if (confirmPassword !== password) {
    document.getElementById("confirmError").innerHTML =
      "Passwords do not match.";
    isValid = false;
  }

  if (password.length < 10) {
  document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
  isValid = false;
}

if (!/[A-Z]/.test(password)) {
  document.getElementById("passError").innerHTML = "Password must include an uppercase letter.";
  isValid = false;
}

if (!/[a-z]/.test(password)) {
  document.getElementById("passError").innerHTML = "Password must include a lowercase letter.";
  isValid = false;
}

if (!/[0-9]/.test(password)) {
  document.getElementById("passError").innerHTML = "Password must include a number.";
  isValid = false;
}

  // =========================
  // TOPIC QUESTIONS
  // =========================

  let helpType = document.getElementById("helpType").value;
  if (helpType === "") {
    document.getElementById("helpError").innerHTML = "Please choose an option.";
    isValid = false;
  }

  let causes = document.getElementsByName("causes");
  let causeChecked = false;
  for (let i = 0; i < causes.length; i++) {
    if (causes[i].checked) {
      causeChecked = true;
    }
  }
  if (!causeChecked) {
    document.getElementById("causeError").innerHTML =
      "Select at least one cause.";
    isValid = false;
  }

  let frequency = document.getElementsByName("frequency");
  let freqSelected = false;
  for (let i = 0; i < frequency.length; i++) {
    if (frequency[i].checked) {
      freqSelected = true;
    }
  }
  if (!freqSelected) {
    document.getElementById("freqError").innerHTML =
      "Select one option.";
    isValid = false;
  }

  // SUCCESS MESSAGE
    if (isValid) {
    // SUCCESS MESSAGE (only if all validations pass)
    document.getElementById("successMessage").innerHTML = "Signup successful! Welcome to the mission!";
    return false;
  }

  return isValid;  // Prevents submission if invalid
}
