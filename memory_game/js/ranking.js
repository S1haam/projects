document.addEventListener("DOMContentLoaded", () => {
  // manages leaderboard
  class Ranking {
    constructor() {
      this.tableBody = document.querySelector("#ranking-table tbody");
      if (!this.tableBody) return;
      this.rankingData = JSON.parse(localStorage.getItem("ranking")) || [];
      this.displayRanking();
    }
    //  sorts the rankings table from lowest time then lowest amount of tries
    sortRanking() {
      return this.rankingData.sort(
        (a, b) => a.time - b.time || a.tries - b.tries
      );
    }
    // when theres no users to rank
    showEmptyMessage() {
      this.tableBody.innerHTML = `
        <tr>
          <td colspan="4">No rankings yet — play the game to appear here!</td>
        </tr>
      `;
    }

    // creates and displays table rows depending on rankings data
    renderTable(sortedRanking) {
      this.tableBody.innerHTML = ""; //clears old table rows

      // loops through each users ranking and creates a new row
      sortedRanking.forEach((entry, index) => {
        const rows = document.createElement("tr");
        rows.innerHTML = `
          <td>${index + 1}</td>
          <td>${entry.username}</td>
          <td>${entry.time}</td>
          <td>${entry.tries}</td>
        `;
        this.tableBody.appendChild(rows);
      });
    }

    displayRanking() {
      if (this.rankingData.length === 0) {
        this.showEmptyMessage();
        return;
      }

      const sortedRanking = this.sortRanking();
      this.renderTable(sortedRanking);
    }
  }
  new Ranking();
});
