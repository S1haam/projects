document.addEventListener("DOMContentLoaded", () => {
  class Login {
    constructor() {
      // elements from html
      this.loginButton = document.querySelector(".login-butt");
      this.usernameInput = document.querySelector(
        'input[placeholder="Enter your username"]'
      );
      this.passwordInput = document.querySelector(
        'input[placeholder="Enter your password"]'
      );
      // stops if elements missing
      if (!this.loginButton || !this.usernameInput || !this.passwordInput)
        return;
      // creates space for feedback and setup event listeners
      this.createFeedbackElement();
      this.addEventListener();
    }
    // message under password input foruser feedback
    createFeedbackElement() {
      this.feedback = document.createElement("span");
      this.feedback.classList.add("feedback-msg");
      this.feedback.style.display = "block";
      this.feedback.style.marginTop = "5px";
      this.feedback.style.fontSize = "14px";
      this.passwordInput.parentNode.appendChild(this.feedback);
    }
    // animated feeback messsage
    showMessage(text, color = "red") {
      this.feedback.textContent = text;
      this.feedback.style.color = color;
      this.feedback.style.opacity = 0;
      this.feedback.style.transition =
        "opacity 0.5s ease-in-out, transform 0.3s ease";
      this.feedback.style.transform = "translateY(-10px)";
      setTimeout(() => {
        this.feedback.style.opacity = 1;
        this.feedback.style.transform = "translateY(0)";
      }, 10);
    }

    // validate login inputs and logins and if correct
    handleLogin(event) {
      event.preventDefault();
      // takes in both fields
      const username = this.usernameInput.value.trim();
      const password = this.passwordInput.value.trim();
      // makes sure both inputs are filled
      if (!username || !password) {
        this.showMessage("Please enter both username and password!!");
        return;
      }
      // gets stored user for local storage
      const users = JSON.parse(localStorage.getItem("users")) || [];
      // finds matching username and password
      const foundUser = users.find(
        (u) => u.username === username && u.password === password
      );
      // if not found
      if (!foundUser) {
        this.showMessage("Invalid username or password!!");
        return;
      }

      // successful login
      localStorage.setItem("loggedInUser", JSON.stringify({ username }));
      this.showMessage("Login successful!! Let's go to the game", "green");

      setTimeout(() => {
        window.location.href = "../index.html";
      }, 1500);
    }

    // event listener to login button and login attempts
    addEventListener() {
      this.loginButton.addEventListener("click", (e) => this.handleLogin(e));
    }
  }
  // intialises login class once dom has loaded
  new Login();
});
