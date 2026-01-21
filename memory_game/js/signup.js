document.addEventListener("DOMContentLoaded", () => {
  class Signup {
    constructor() {
      // elements from html
      this.signupButton = document.querySelector(".signup-butt");
      this.nameInput = document.querySelector(
        'input[placeholder="Enter your Name"]'
      );
      this.usernameInput = document.querySelector(
        'input[placeholder="Enter your username"]'
      );
      this.emailInput = document.querySelector(
        'input[placeholder="Enter your email"]'
      );
      this.passwordInput = document.querySelector(
        'input[placeholder="Enter your password"]'
      );
      // stops if elements missing
      if (
        !this.signupButton ||
        !this.nameInput ||
        !this.usernameInput ||
        !this.emailInput ||
        !this.passwordInput
      )
        return;
      this.createFeedbackElements();
      this.addEventListener();
    }
    // messages below inputs for feedback/errors
    createFeedbackElements() {
      this.usernameMsg = document.createElement("span");
      this.emailMsg = document.createElement("span");
      this.passwordMsg = document.createElement("span");
      this.generalMsg = document.createElement("span");

      this.generalMsg.classList.add("general-feedback");
      this.generalMsg.style.display = "block";
      this.generalMsg.style.marginTop = "10px";
      this.generalMsg.style.fontSize = "14px";

      this.usernameInput.parentNode.appendChild(this.usernameMsg);
      this.emailInput.parentNode.appendChild(this.emailMsg);
      this.passwordInput.parentNode.appendChild(this.passwordMsg);
      this.signupButton.parentNode.appendChild(this.generalMsg);
    }

    showMessage(element, text, color = "red") {
      element.textContent = text;
      element.style.color = color;
      element.style.opacity = 0;
      element.style.transition =
        "opacity 0.5s ease-in-out, transform 0.3s ease";
      element.style.transform = "translateY(-10px)";
      setTimeout(() => {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
      }, 10);
    }
    // validates input formats use regex
    validateInputs(name, username, email, password) {
      if (!name || !username || !email || !password) {
        this.showMessage(this.generalMsg, " Enter your details!!");
        return false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        this.showMessage(this.emailMsg, "Invalid email format!!");
        return false;
      }

      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%&]).{7,}$/;
      if (!passwordPattern.test(password)) {
        this.showMessage(
          this.passwordMsg,
          "Password must include at least one uppercase letter, one lowercase, one special character and be at least 7 characters!"
        );
        return false;
      }

      return true;
    }
    // checks if usename/email already exist in local storage
    userExists(users, username, email) {
      if (users.find((u) => u.email === email)) {
        this.showMessage(this.emailMsg, "Email already used!!");
        return true;
      }
      if (users.find((u) => u.username === username)) {
        this.showMessage(this.usernameMsg, "Username already used!!");
        return true;
      }
      return false;
    }

    handleSignup(event) {
      event.preventDefault(); //prevents form from freshing the page
      // user input values
      const name = this.nameInput.value.trim();
      const username = this.usernameInput.value.trim();
      const email = this.emailInput.value.trim();
      const password = this.passwordInput.value.trim();
      // clears previous feedback message
      this.usernameMsg.textContent = "";
      this.emailMsg.textContent = "";
      this.passwordMsg.textContent = "";
      this.generalMsg.textContent = "";

      // checks requirements
      if (!this.validateInputs(name, username, email, password)) return;
      // stores/starts new array
      let users = JSON.parse(localStorage.getItem("users")) || [];
      // stops is user exists
      if (this.userExists(users, username, email)) return;

      // reates new user and saves to local storage
      const newUser = { name, username, email, password, bestTime: null };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      // success message and redirects to login
      this.showMessage(
        this.generalMsg,
        "Account created successfully!! Redirecting to login...",
        "green"
      );

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    }

    addEventListener() {
      this.signupButton.addEventListener("click", (e) => this.handleSignup(e));
    }
  }
  new Signup();
});
