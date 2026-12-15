// js/main.js
document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.getElementById("menuToggle");
  var navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  var bookingForm = document.getElementById("bookingForm");
  if (!bookingForm) {
    return;
  }

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var fullNameInput = document.getElementById("fullName");
    var phoneInput = document.getElementById("phoneNumber");
    var equipmentInput = document.getElementById("equipmentChoice");
    var dateInput = document.getElementById("rentalDate");
    var durationInput = document.getElementById("rentalDuration");
    var termsInput = document.getElementById("termsAgree");

    var fullNameError = document.getElementById("fullNameError");
    var phoneError = document.getElementById("phoneError");
    var equipmentError = document.getElementById("equipmentError");
    var dateError = document.getElementById("dateError");
    var durationError = document.getElementById("durationError");
    var termsError = document.getElementById("termsError");
    var successBox = document.getElementById("bookingSuccess");

    // Clear previous messages
    fullNameError.textContent = "";
    phoneError.textContent = "";
    equipmentError.textContent = "";
    dateError.textContent = "";
    durationError.textContent = "";
    termsError.textContent = "";
    successBox.textContent = "";
    successBox.classList.add("hidden-box");

    var isValid = true;

    // Validation 1: Full Name (non-empty and minimum length)
    var trimmedName = fullNameInput.value.trim();
    if (trimmedName.length === 0) {
      fullNameError.textContent = "Please enter your full name.";
      isValid = false;
    } else if (trimmedName.length < 2) {
      fullNameError.textContent = "Full name must be at least 2 characters.";
      isValid = false;
    }

    // Validation 2: Phone Number (only digits 0-9 after removing spaces/hyphens, 8 to 15 digits)
    var rawPhone = phoneInput.value.trim();
    var cleanedPhone = "";
    for (var i = 0; i < rawPhone.length; i++) {
      var ch = rawPhone.charAt(i);
      if (ch !== " " && ch !== "-") {
        cleanedPhone += ch;
      }
    }

    var allDigits = cleanedPhone.length > 0;
    for (var j = 0; j < cleanedPhone.length; j++) {
      var code = cleanedPhone.charCodeAt(j);
      if (code < 48 || code > 57) {
        allDigits = false;
        break;
      }
    }

    if (!allDigits || cleanedPhone.length < 8 || cleanedPhone.length > 15) {
      phoneError.textContent = "Enter a valid phone number using 8 to 15 digits.";
      isValid = false;
    }

    // Validation 3: Equipment Choice (must select a non-empty option)
    if (equipmentInput.value === "") {
      equipmentError.textContent = "Please select a camera or lens package.";
      isValid = false;
    }

    // Validation 4: Rental Date (must be chosen and not earlier than today)
    var selectedDate = dateInput.value;
    var todayObj = new Date();
    var year = String(todayObj.getFullYear());
    var monthNum = todayObj.getMonth() + 1;
    var dayNum = todayObj.getDate();
    var month = monthNum < 10 ? "0" + String(monthNum) : String(monthNum);
    var day = dayNum < 10 ? "0" + String(dayNum) : String(dayNum);
    var todayStr = year + "-" + month + "-" + day;

    if (selectedDate === "") {
      dateError.textContent = "Please select a rental start date.";
      isValid = false;
    } else if (selectedDate < todayStr) {
      dateError.textContent = "Rental start date cannot be in the past.";
      isValid = false;
    }

    // Validation 5a: Duration (numeric value between 1 and 30 days)
    var durationValue = Number(durationInput.value);
    if (
      durationInput.value.trim() === "" ||
      Number.isNaN(durationValue) ||
      durationValue < 1 ||
      durationValue > 30
    ) {
      durationError.textContent = "Enter a rental duration between 1 and 30 days.";
      isValid = false;
    }

    // Validation 5b: Terms & Conditions agreement checkbox
    if (!termsInput.checked) {
      termsError.textContent = "You must agree to the Terms & Conditions before booking.";
      isValid = false;
    }

    if (isValid) {
      successBox.classList.remove("hidden-box");
      successBox.textContent =
        "Reservation submitted for " +
        trimmedName +
        " — " +
        equipmentInput.value +
        " starting " +
        selectedDate +
        " for " +
        durationValue +
        " day(s).";
      bookingForm.reset();
    }
  });
});