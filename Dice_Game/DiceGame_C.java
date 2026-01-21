
import java.util.Scanner;

public class DiceGame_C {

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

//        game rules
        welcomeScreen(input);

//list of players
        String[] players = {"Player 1", "Player 2", "Player 3"};

//rolls
        int[][] rolls = new int[3][11];

//which columns are used
        boolean[][] filledColumns = new boolean[3][11];

//stores  total scores
        int[] totalPoints = new int[3];

//main game 
        for (int round = 1; round <= 11; round++) {
            System.out.println("\n====== ROUND " + round + " ======");

//    player turns 
            for (int p = 0; p < 3; p++) {
                System.out.print(players[p] + ", press 'r' to roll the dice: ");
                while (!input.nextLine().equalsIgnoreCase("r")) {
                    System.out.print("Only type 'r' to roll the dice!!: ");
                }

//    rolling of both dice and total
                int[] dice = rollDice();
                int firstDie = dice[0];
                int secondDie = dice[1];
                int total = firstDie + secondDie;
                System.out.println("You rolled " + firstDie + " and " + secondDie + " which makes a total: " + total);

//player choose column
                int chosenColumn = chooseColumn(input, filledColumns, p, round);
                int collIndex = chosenColumn - 2;

//total put in table
                rolls[p][collIndex] = total;
                filledColumns[p][collIndex] = true;

//checks if roll can be put in column 
//and compares rolls all players have rolled 
                updateColumn(rolls, totalPoints, collIndex, players);

//shows updated table
                displayTable(players, rolls, totalPoints);
            }
        }
        
//Game Complete and results
        finalResults(players, totalPoints);
        input.close();
    }

//   welcome and rules
    public static void welcomeScreen(Scanner input) {
        System.out.println("===============================");
        System.out.println("        Welcome to the Dice Game!!");
        System.out.println("===============================");
        System.out.println("RULES:");
        System.out.println("1.This is a three player Game, take turns to roll the two dice");
        System.out.println("2.Choose one column between (2-12) to place your rolls");
        System.out.println("3.For Round1 players can't choose the same column");
        System.out.println("4.Each player can only use a column once");
        System.out.println("5.When a column is complete the player with the highest roll wins that column");
        System.out.println("6.The winner of a column wins the score of that column number");
        System.out.println("7.If there is a tie nobody wins those points");
        System.out.println("===============================");
        System.out.println("Press Enter to start the Game: ");
        input.nextLine();
    }

//    choose column
    public static int chooseColumn(Scanner input, boolean[][] filledColumns, int currentPlayer, int round) {
        int coll = -1;
        boolean valid = false;

        while (!valid) {
            System.out.print("Choose a column (2-12): ");

            if (input.hasNextInt()) {
                coll = input.nextInt();
                input.nextLine();

                if (coll >= 2 && coll <= 12) {
                    int collIndex = coll - 2;

                    if (filledColumns[currentPlayer][collIndex]) {
                        System.out.println("You have already used that collumn.Pick a different one!!: ");
                    } else if (round == 1 && anotherPlayerUsed(filledColumns, currentPlayer, collIndex)) {
                    } else {
                        valid = true;
                    }

                } else {
                    System.out.println("Column must be between 2 and 12.Choose again: ");

                }
            } else {
                input.nextLine();
                System.out.println("Please only enter a number between 2 and 12.Choose AGAIN!!: ");
            }
        }
        return coll;
    }

//    round 1  if collumn was already used
    public static boolean anotherPlayerUsed(boolean[][] filledColumns, int currentPlayer, int collIndex) {
        for (int i = 0; i < filledColumns.length; i++) {
            if (i != currentPlayer && filledColumns[i][collIndex]) {
               System.out.println("Remember rules Round 1 you must choose a different column. Try again!!");
                return true;
            }
        }
        return false;
    }

//    Game logic 
    
//    dice roll
    public static int[] rollDice() {
        int dice1 = (int) (Math.random() * 6) + 1;
        int dice2 = (int) (Math.random() * 6) + 1;
        return new int[]{dice1, dice2};
    }

//    update collumns
    public static void updateColumn(int[][] rolls, int[] totalPoints, int coll, String[] players) {
        int placedCount = 0;
        for (int i = 0; i < 3; i++) {
            if (rolls[i][coll] != 0) {
                placedCount++;
            }
        }

//when 2 rolls placed in collumn comparison made and lower score replaced with x
        if (placedCount == 2) {
            int firstIndex = -1;
            int secondIndex = -1;

            for (int i = 0; i < 3; i++) {
                if (rolls[i][coll] > 0) {
                    if (firstIndex == -1) {
                        firstIndex = i;
                    } else {
                        secondIndex = i;
                    }
                }
            }
            if (firstIndex != -1 && secondIndex != -1) {
                int firstRoll = rolls[firstIndex][coll];
                int secondRoll = rolls[secondIndex][coll];

                if (firstRoll > secondRoll) {
                    rolls[secondIndex][coll] = -1;

                } else if (secondRoll > firstRoll) {
                    rolls[firstIndex][coll] = -1;
                }
            }
        }
//recount if column is filled
        int playersInColumn = 0;
        for (int i = 0; i < 3; i++) {
            if (rolls[i][coll] != 0) {
                playersInColumn++;
            }
        }
//highest roll wins
        if (playersInColumn == 3) {
            int highest = -1;
            int winner = -1;
            boolean tie = false;

            for (int i = 0; i < 3; i++) {
                int currentRoll = rolls[i][coll];
                if (currentRoll <= 0) {
                    continue;
                }

                if (currentRoll > highest) {
                    highest = currentRoll;
                    winner = i;
                    tie = false;
                } else if (currentRoll == highest) {
                    tie = true;
                }
            }
//if tie no points
            if (tie || highest == -1) {
                System.out.println("\n Column " + (coll + 2) + " is tied. Nobody gets a point.");
                for (int i = 0; i < 3; i++) {
                    rolls[i][coll] = -1;
                }
            } else {
//    scores awardered have to be equal to column number
                System.out.println("\n Column " + (coll + 2) + " won by " + players[winner]
                        + "!! +" + (coll + 2) + " points will be added to score.");
                totalPoints[winner] += (coll + 2);

//other rolls replaced with x
                for (int i = 0; i < 3; i++) {
                    if (i != winner && rolls[i][coll] != 0) {
                        rolls[i][coll] = -1;
                    }
                }
            }

        }

    }

//results and display table
    public static void displayTable(String[] players, int[][] rolls, int[] totalPoints) {
        System.out.println("\nCurrent Score Table:");
        System.out.println("+------------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+--------+");
        System.out.println("\n| Player     |  2  |  3  |  4  |  5  |  6  |  7  |  8  |  9  | 10  | 11  | 12  | Score  |");
        System.out.println("+------------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+--------+");

        for (int i = 0; i < players.length; i++) {
            System.out.printf("| %-10s", players[i]);
            for (int j = 0; j < 11; j++) {
                String cell;
                if (rolls[i][j] == 0) {
                    cell = "-";

                } else if (rolls[i][j] == -1) {
                    cell = "X";
                } else {
                    cell = String.valueOf(rolls[i][j]);

                }
                System.out.printf("| %3s ", cell);

            }
            System.out.printf("| %6d |\n", totalPoints[i]);
        }
        System.out.println("+------------+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+-----+--------+");

    }

//final results
    public static void finalResults(String[] players, int[] totalPoints) {
        System.out.println("\n====== GaAME OVER!! ======");
        for (int i = 0; i < players.length; i++) {
            System.out.println(players[i] + " total scores: " + totalPoints[i]);

        }
        int highest = -1;
        int winner = -1;
        boolean tie = false;

//    highest scoring player
        for (int i = 0; i < totalPoints.length; i++) {
            int currentScore = totalPoints[i];
            if (currentScore > highest) {
                highest = currentScore;
                winner = i;
                tie = false;

            } else if (currentScore == highest) {
                tie = true;
            }
        }

//results
        if (tie) {
            System.out.println("\n The game finished in a tie!");
        } else {
            System.out.println("\n Final winner: " + players[winner] + " with " + highest + " points. Congrats!!");
        }
    }
}
