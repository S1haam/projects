package task1;

// superbowl class represents one superbowl record from the dataset
// this class only stores data and provides simple access methods
public class Superbowl {

    // year the superbowl was played
    private int year;

    // superbowl number in roman numerals (e.g. i, ii, iii)
    private String superbowlNo;

    // name of the winning team
    private String winner;

    // score of the winning team
    private int winnerScore;

    // name of the losing team
    private String loser;

    // score of the losing team
    private int loserScore;

    // most valuable player of the superbowl
    private String mvp;

    // stadium where the superbowl was played
    private String stadium;

    // city where the stadium is located
    private String city;

    // state where the superbowl was played
    private String state;

    // constructor used to create a superbowl object
    // all values are passed in directly from the file parsing
    public Superbowl(int year, String superbowlNo, String winner, int winnerScore,
                     String loser, int loserScore, String mvp,
                     String stadium, String city, String state) {

        this.year = year;
        this.superbowlNo = superbowlNo;
        this.winner = winner;
        this.winnerScore = winnerScore;
        this.loser = loser;
        this.loserScore = loserScore;
        this.mvp = mvp;
        this.stadium = stadium;
        this.city = city;
        this.state = state;
    }

    // returns the year of the superbowl
    public int getYear() {
        return year;
    }

    // returns the superbowl number
    public String getSuperbowlNo() {
        return superbowlNo;
    }

    // returns the name of the winning team
    public String getWinner() {
        return winner;
    }

    // returns the name of the losing team
    public String getLoser() {
        return loser;
    }

    // returns the state where the superbowl was played
    public String getState() {
        return state;
    }

    // returns a formatted string containing full superbowl details
    // this method is used when selecting a specific superbowl
    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();

        sb.append("Superbowl ").append(superbowlNo).append("\n");
        sb.append("Venue: ").append(stadium)
          .append(", ").append(city)
          .append(", ").append(state).append("\n");
        sb.append(winner).append(" ").append(winnerScore)
          .append(" - ")
          .append(loser).append(" ").append(loserScore).append("\n");
        sb.append("MVP: ").append(mvp);

        return sb.toString();
    }
}
