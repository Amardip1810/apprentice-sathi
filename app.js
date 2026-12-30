
function login() {
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("कृपया Email और Password भरें।");
    return;
  }

  alert(
    "Apprentice Sathi: " +
    role +
    " Login सुविधा Firebase से अगले चरण में जोड़ी जाएगी।"
  );
}
