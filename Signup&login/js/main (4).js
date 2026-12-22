var userName = document.getElementById("userName");
var userEmail = document.getElementById("userEmail");
var userPassword = document.getElementById("userPassword");

var userList = [];

if (localStorage.getItem("users") != null) {
  userList = JSON.parse(localStorage.getItem("users"));
}

function addUser() {
  if (
    validationInputs(userName, "msgName") &&
    validationInputs(userEmail, "msgEmail") &&
    validationInputs(userPassword, "msgPassword")
  ) {
    var user = {
      name: userName.value.trim(),
      email: userEmail.value.trim(),
      password: userPassword.value.trim(),
    };

    for (var i = 0; i < userList.length; i++) {
      if (userList[i].email == user.email) {
        alert("Email already exists");
        return;
      }
    }

    userList.push(user);

    localStorage.setItem("users", JSON.stringify(userList));

    alert("Account Created Successfully");

    window.location.href = "login.html";
  }
}

function validationInputs(element, msgId) {
  var regex = {
    userName: /^[a-zA-Z][a-zA-Z0-9_]{2,19}$/,
    userEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    userPassword:
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
  };

  var msg = document.getElementById(msgId);

  if (regex[element.id].test(element.value.trim())) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    msg.classList.add("d-none");
    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    msg.classList.remove("d-none");
    return false;
  }
}


function login() {
    var email = document.getElementById("loginEmail").value.trim();
    var password = document.getElementById("loginPassword").value.trim();

    var users = JSON.parse(localStorage.getItem("users")) || [];

    var msg = document.getElementById("loginMsg");

    for (var i = 0; i < users.length; i++) {
        if (
            users[i].email == email &&
            users[i].password == password
        ) {
            localStorage.setItem(
                "currentUser",
                JSON.stringify(users[i])
            );

            msg.classList.add("d-none");

            window.location.href = "welcomePage.html";
            return;
        }
    }

    msg.classList.remove("d-none");
}

  var currentUser =
  JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
  document.getElementById("welcomeMessage").textContent =
    "Welcome " + currentUser.name;
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  }




  document.addEventListener("keydown",function(e){

    if(e.key==="Enter"){
      addUser()

    }

  })


  document.addEventListener("keydown",function(e){

    if(e.key==="Enter"){
      login()

    }

  })