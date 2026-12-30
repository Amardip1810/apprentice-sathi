function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!email || !password) {
    alert("Email aur Password bhariye.");
    return;
  }

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      if (role === "admin") {
        alert("Admin Login Successful!");
      } else {
        alert("Employee Login Successful!");
      }
    })
    .catch((error) => {
      alert("Login nahi hua: " + error.message);
    });
}
