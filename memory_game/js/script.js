document.addEventListener("DOMContentLoaded", () => {
  // main class
  class MeowmoryGame {
    constructor(
      boardId,
      countdownId,
      shuffleId,
      timerId,
      triesId,
      startScreenId
    ) {
      //  my html elements
      this.gameBoard = document.getElementById(boardId);
      this.countdownEl = document.getElementById(countdownId);
      this.shuffleButt = document.getElementById(shuffleId);
      this.timerEl = document.getElementById(timerId);
      this.triesEl = document.getElementById(triesId);
      this.startScreen = document.getElementById(startScreenId);

      // stores states and variables
      this.totalTime = 0;
      this.timerInterval = null;
      this.currentRound = 1;
      this.maxRounds = 3;
      this.cards = [];
      this.firstCard = null;
      this.secondCard = null;
      this.lockBoard = false;
      this.matchedPairs = 0;
      this.totalGuesses = 0;

      // reshuffles the current round
      this.shuffleButt.addEventListener("click", () => {
        if (this.currentRound <= this.maxRounds) {
          this.shuffleUnturnedCards();
        }
      });
    }

    //  3 sec countdown
    startCountdown() {
      this.startScreen.style.display = "none";
      this.countdownEl.style.display = "flex";
      this.countdownEl.style.justifyContent = "center";
      this.countdownEl.style.alignItems = "center";
      let counter = 3;

      const interval = setInterval(() => {
        this.countdownEl.textContent = counter;
        counter--;

        // when countdown ends shows board and timer starts
        if (counter < 0) {
          clearInterval(interval);
          this.countdownEl.style.display = "none";
          this.gameBoard.style.display = "grid";
          document.getElementById("shuffle-section").style.display = "block";
          this.timerEl.style.display = "block";
          this.triesEl.style.display = "block";

          this.startTimer();
          this.startRound(this.currentRound);
        }
      }, 1000);
    }

    // starts timer and tracks how long user takes to complete all rounds
    startTimer() {
      let seconds = 0;
      this.timerInterval = setInterval(() => {
        seconds++;
        this.totalTime = seconds;
        this.timerEl.textContent = `Time: ${seconds}s`;
      }, 1000);
    }
    // timer stops when game finished
    stopTimer() {
      clearInterval(this.timerInterval);
    }
    // starts/reshuffles depending on round
    startRound(roundNum) {
      this.gameBoard.innerHTML = "";
      this.firstCard = null;
      this.secondCard = null;
      this.lockBoard = false;
      this.matchedPairs = 0;

      // number of cards per round
      let rows, coll, cardCount;
      if (roundNum === 1) {
        rows = 2;
        coll = 3;
        cardCount = 6;
      } else if (roundNum === 2) {
        rows = 3;
        coll = 4;
        cardCount = 12;
      } else if (roundNum === 3) {
        rows = 3;
        coll = 6;
        cardCount = 18;
      }
      // styles grid layout
      this.gameBoard.style.gridTemplateColumns = `repeat(${coll}, 100px)`;
      this.gameBoard.style.gridGap = "15px";

      // possible emojis
      const emojis = [
        "🐱",
        "🐶",
        "🐰",
        "🐼",
        "🐸",
        "🐹",
        "🐨",
        "🦊",
        "🐯",
        "🐷",
        "🐻",
        "🦁",
        "🐮",
      ];

      // chooses emoji depending on card count, duplicates and shuffles them
      const selected = emojis.slice(0, cardCount / 2);
      this.cards = [...selected, ...selected].sort(() => Math.random() - 0.5);

      // dynamically creates card elements
      this.cards.forEach((emoji) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.textContent = "❓";
        card.dataset.emoji = emoji;
        this.gameBoard.appendChild(card);
      });

      this.addCardLogic();
    }
    // card flipping, matching and logic
    addCardLogic() {
      const cardElements = document.querySelectorAll(".card");

      cardElements.forEach((card) => {
        card.addEventListener("click", () => {
          // ignores the clicks if board is locked, same card or already revealed
          if (
            this.lockBoard ||
            card === this.firstCard ||
            card.textContent !== "❓"
          )
            return;
          // flips card and reveals
          card.textContent = card.dataset.emoji;
          card.classList.add("flipped");
          // stores first card clicked
          if (!this.firstCard) {
            this.firstCard = card;
            return;
          }
          // otherwise second
          this.secondCard = card;
          this.lockBoard = true;
          this.totalGuesses++;
          this.triesEl.textContent = `Tries: ${this.totalGuesses}`;
          // match found
          if (this.firstCard.dataset.emoji === this.secondCard.dataset.emoji) {
            this.firstCard.classList.add("matched");
            this.secondCard.classList.add("matched");
            this.matchedPairs++;

            // reset for next pair
            this.firstCard = null;
            this.secondCard = null;
            this.lockBoard = false;

            // if round is completed
            const totalPairs = this.cards.length / 2;
            if (this.matchedPairs === totalPairs) {
              if (this.currentRound < this.maxRounds) {
                this.currentRound++;
                setTimeout(() => this.startRound(this.currentRound), 1000);
              } else {
                setTimeout(() => this.gameComplete(), 1000);
              }
            }
            // flips if not matched
          } else {
            setTimeout(() => {
              this.firstCard.textContent = "❓";
              this.secondCard.textContent = "❓";
              this.firstCard.classList.remove("flipped");
              this.secondCard.classList.remove("flipped");

              this.firstCard = null;
              this.secondCard = null;
              this.lockBoard = false;
            }, 800);
          }
        });
      });
    }

    // shuffles cards that havent been turned
    shuffleUnturnedCards() {
      const unturnedCards = Array.from(
        this.gameBoard.querySelectorAll(".card")
      ).filter((card) => card.textContent === "❓");
      const unturnedEmojis = unturnedCards.map((card) => card.dataset.emoji);
      // shuffles order
      unturnedEmojis.sort(() => Math.random() - 0.5);

      unturnedCards.forEach((card, index) => {
        card.dataset.emoji = unturnedEmojis[index];
      });
    }
    // message when game is complete
    gameComplete() {
      this.stopTimer();
      // hides timer and tries
      document.getElementById("shuffle-section").style.display = "none";
      this.timerEl.style.display = "none";
      this.triesEl.style.display = "none";
      // gets username of user
      const username = localStorage.getItem("loggedInUser")
        ? JSON.parse(localStorage.getItem("loggedInUser")).username
        : "Guest";

      // creates game complete message
      const message = document.createElement("div");
      message.id = "game-complete-message";
      message.innerHTML = `
        🎉 Game Complete! 🎉<br>
        Time: ${this.totalTime}s<br>
        Tries: ${this.totalGuesses}<br>
        <span style="font-size: 18px;">
          Check the <a href="html/ranking.html" style="color: yellow;">Rankings Page</a>
        </span>
      `;

      // centers the message
      const wrapper = document.createElement("div");
      wrapper.style.display = "flex";
      wrapper.style.justifyContent = "center";
      wrapper.style.alignItems = "center";
      wrapper.style.minHeight = "60vh";
      wrapper.appendChild(message);

      const gameSection = document.getElementById("game-section");
      gameSection.innerHTML = "";
      gameSection.appendChild(wrapper);
      // saves users results to leaderboard
      this.saveRanking(username, this.totalTime, this.totalGuesses);
    }
    // saves/updates the players ranking in localstorage
    saveRanking(username, time, tries) {
      let ranking = JSON.parse(localStorage.getItem("ranking")) || [];
      // checks if user already exists in leaderboard
      const existingIndex = ranking.findIndex((r) => r.username === username);
      //  only updates if new time is better or tries are less
      if (existingIndex !== -1) {
        const existing = ranking[existingIndex];
        if (
          time < existing.time ||
          (time === existing.time && tries < existing.tries)
        ) {
          ranking[existingIndex] = { username, time, tries };
        }
      } else {
        // adds new user to rankings
        ranking.push({ username, time, tries });
      }
      // sorts leaderboard
      ranking.sort((a, b) => a.time - b.time || a.tries - b.tries);
      localStorage.setItem("ranking", JSON.stringify(ranking));
      return ranking;
    }
  }

  // intialise the game and handles login/layout
  const playButt = document.getElementById("play-butt");
  const userInfo = document.getElementById("user-info");
  const logoutButt = document.getElementById("logout-butt");

  // new game instance
  const game = new MeowmoryGame(
    "game-board",
    "countdown",
    "shuffle-butt",
    "timer",
    "tries",
    "start-screen"
  );

  // check if user is logged in
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (user) {
    userInfo.textContent = `Logged in as: ${user.username}`;
    logoutButt.style.display = "block";
  } else {
    userInfo.textContent = "";
    logoutButt.style.display = "none";
  }

  // logout
  logoutButt.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });

  // play button starts countdown or rediretcs to login if not logged in
  if (playButt) {
    playButt.addEventListener("click", () => {
      const user = JSON.parse(localStorage.getItem("loggedInUser"));
      if (!user) {
        window.location.href = "html/login.html";
        return;
      }
      game.startCountdown();
    });
  }
});
