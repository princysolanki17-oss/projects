document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error-msg");

  // Dummy check (replace with real auth logic)
  if (username === "admin" && password === "1234") {
    errorMsg.style.color = "green";
    errorMsg.textContent = "Login successful!";
    // Redirect or proceed
  } else {
    errorMsg.style.color = "red";
    errorMsg.textContent = "Invalid username or password.";
  }
});
