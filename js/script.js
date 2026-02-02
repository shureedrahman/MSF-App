let phoneNumber = document.getElementById("phoneNumber");
let pin = document.getElementById("pin");
let loginBtn = document.getElementById("loginBtn");
let errorAlert = document.getElementById("errorAlert");
let successAlert = document.getElementById("successAlert");
let loginScrn = document.getElementById("loginScrn");
let addmoney = document.getElementById("welcomeScrn");
let cashout = document.getElementById("welcomeScrn");
let amount = document.getElementById("amount");
let pin2 = document.getElementById("pin2");

// Login Page Start =================
loginBtn.addEventListener("click", () => {
  console.log("clicked");

  if (phoneNumber.value == "1234" && pin.value == "1234") {
    loginScrn.style.display = "none";
    welcomeScrn.style.display = "block";
  } else if (phoneNumber.value == "" || pin.value == "") {
    errorAlert.style.display = "block";
  } else {
    errorAlert.style.display = "block";
  }
});
// Login Page End =================

// Second Page Start =================

addmoney.addEventListener("click", () => {
  console.log("clicked");

 if (pin2.value == "1234")  {
    welcomeScrn.style.display = "block";
 }
 else {
     errorAlert.style.display = "block";
 }
  })
  
cashout.addEventListener("click", () => {
  console.log("clicked");

 if (pin2.value == "1234")  {
    welcomeScrn.style.display = "block";
 }
 else {
     errorAlert.style.display = "block";
 }
  })
// Second Page End =================
