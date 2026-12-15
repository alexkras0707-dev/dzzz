let id = (id) => document.getElementById(id);

let classes = (classes) => document.getElementsByClassName(classes);

let username = id("username"),
  email = id("email"),
  password = id("password"),
  confirmPassword = id("confirm-password"),
  form = id("form"),
  errorMsg = classes("error"),
  successIcon = classes("success-icon"),
  failureIcon = classes("failure-icon");

let letter = id("letter"),
  capital = id("capital"),
  number = id("number"),
  length = id("length");

// 1. Проверка пароля на сложность при вводе
password.onkeyup = function () {
  let lowerCaseLetters = /[a-z]/g;
  if (password.value.match(lowerCaseLetters)) {
    letter.classList.remove("invalid");
    letter.classList.add("valid");
  } else {
    letter.classList.remove("valid");
    letter.classList.add("invalid");
  }

  let upperCaseLetters = /[A-Z]/g;
  if (password.value.match(upperCaseLetters)) {
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }

  let numbers = /[0-9]/g;
  if (password.value.match(numbers)) {
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }

  if (password.value.length >= 8) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isUsernameOk = engine(username, 0, "Username cannot be blank");
  let isEmailOk = engine(email, 1, "Email cannot be blank");
  let isPasswordOk = checkPassword(password, 2);
  let isConfirmOk = checkConfirmPassword(confirmPassword, 3);

  // 4. Передача данных на новую html-страницу через localStorage
  if (isUsernameOk && isEmailOk && isPasswordOk && isConfirmOk) {
    localStorage.setItem("username", username.value.trim());
    localStorage.setItem("email", email.value.trim());
    localStorage.setItem("password", password.value);

    window.location.href = "result.html";
  }
});

let engine = (id, serial, message) => {
  if (id.value.trim() === "") {
    errorMsg[serial].innerHTML = message;
    id.style.border = "2px solid red";

    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    id.style.border = "2px solid green";

    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
};

let checkPassword = (id, serial) => {
  let val = id.value;
  let isStrong =
    /[a-z]/.test(val) &&
    /[A-Z]/.test(val) &&
    /[0-9]/.test(val) &&
    val.length >= 8;

  if (val.trim() === "") {
    errorMsg[serial].innerHTML = "Password cannot be blank";
    id.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else if (!isStrong) {
    errorMsg[serial].innerHTML =
      "Password must contain lowercase, uppercase, number and min 8 chars";
    id.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    id.style.border = "2px solid green";
    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
};

let checkConfirmPassword = (id, serial) => {
  if (id.value.trim() === "") {
    errorMsg[serial].innerHTML = "Confirm password cannot be blank";
    id.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else if (id.value !== password.value) {
    errorMsg[serial].innerHTML = "Passwords does not match";
    id.style.border = "2px solid red";
    failureIcon[serial].style.opacity = "1";
    successIcon[serial].style.opacity = "0";
    return false;
  } else {
    errorMsg[serial].innerHTML = "";
    id.style.border = "2px solid green";
    failureIcon[serial].style.opacity = "0";
    successIcon[serial].style.opacity = "1";
    return true;
  }
};
