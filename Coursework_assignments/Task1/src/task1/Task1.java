package task1;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.ArrayList;
import java.util.Scanner;

public class Task1 {

    // main entry point for the program
    // controls file loading, menu display and user interaction
    public static void main(String[] args) {

        // arraylist to store all superbowl objects loaded from the file
        ArrayList<Superbowl> superbowls = new ArrayList<>();

        // scanner used for all user input from the console
        Scanner input = new Scanner(System.in);

        try {
            // open the superbowls text file from the project root
            File file = new File("superbowls.txt");
            Scanner fileScanner = new Scanner(file);

            // read the file line by line
            while (fileScanner.hasNextLine()) {
                String line = fileScanner.nextLine();

                // ignore any empty lines in the file
                if (line.trim().isEmpty()) {
                    continue;
                }

                // split the line using the pipe delimiter
                String[] parts = line.split("\\|");

                // extract the year from the first column (e.g. 1967(jan 15))
                String yearPart = parts[0].trim();
                String yearString = yearPart.substring(0, 4);
                int year = Integer.parseInt(yearString);

                // map the remaining fields to variables
                String superbowlNo = parts[1].trim();
                String winner = parts[2].trim();
                int winnerScore = Integer.parseInt(parts[3].trim());
                String loser = parts[4].trim();
                int loserScore = Integer.parseInt(parts[5].trim());
                String mvp = parts[6].trim();
                String stadium = parts[7].trim();
                String city = parts[8].trim();
                String state = parts[9].trim();

                // create a superbowl object using the parsed data
                Superbowl sb = new Superbowl(
                        year,
                        superbowlNo,
                        winner,
                        winnerScore,
                        loser,
                        loserScore,
                        mvp,
                        stadium,
                        city,
                        state
                );

                // add the superbowl object to the list
                superbowls.add(sb);
            }

            // close the file scanner once reading is complete
            fileScanner.close();

            // confirmation message to show how many records were loaded
            System.out.println("loaded superbowls: " + superbowls.size());

            // menu loop keeps running until the user chooses to exit
            int choice;

            do {
                // display the main menu options
                System.out.println("\n-----------------------");
                System.out.println(" nfl superbowls menu");
                System.out.println("-----------------------");
                System.out.println("1. list superbowls by year range");
                System.out.println("2. view a specific superbowl");
                System.out.println("3. search superbowls");
                System.out.println("0. exit");
                System.out.print("enter your choice: ");

                // read the user menu choice
                choice = input.nextInt();
                input.nextLine(); // clear input buffer

                switch (choice) {

                    case 1:
                        // list superbowls between a start year and end year
                        System.out.print("enter start year: ");
                        int startYear = input.nextInt();

                        System.out.print("enter end year: ");
                        int endYear = input.nextInt();
                        input.nextLine(); // clear buffer

                        System.out.println("\nyear | superbowl | winner | loser");
                        System.out.println("--------------------------------------");

                        // loop through all superbowls and print those in range
                        for (Superbowl sb : superbowls) {
                            if (sb.getYear() >= startYear && sb.getYear() <= endYear) {
                                System.out.println(
                                        sb.getYear() + " | "
                                        + sb.getSuperbowlNo() + " | "
                                        + sb.getWinner() + " | "
                                        + sb.getLoser()
                                );
                            }
                        }
                        break;

                    case 2:
                        // select and display a single superbowl by year
                        System.out.print("enter year to view: ");
                        int searchYear = input.nextInt();
                        input.nextLine(); // clear buffer

                        boolean found = false;

                        // search for the superbowl with the matching year
                        for (Superbowl sb : superbowls) {
                            if (sb.getYear() == searchYear) {
                                System.out.println("\n" + sb.toString());
                                found = true;
                                break;
                            }
                        }

                        // message shown if no superbowl was found
                        if (!found) {
                            System.out.println("no superbowl found for that year");
                        }
                        break;

                    case 3:
                        // search submenu for team or state
                        System.out.println("\nsearch menu");
                        System.out.println("1. search by team");
                        System.out.println("2. search by state");
                        System.out.print("enter your choice: ");

                        int searchChoice = input.nextInt();
                        input.nextLine(); // clear buffer

                        if (searchChoice == 1) {
                            // search for superbowls by team name
                            System.out.print("enter team name: ");
                            String team = input.nextLine().toLowerCase();

                            for (Superbowl sb : superbowls) {
                                if (sb.getWinner().toLowerCase().contains(team)
                                        || sb.getLoser().toLowerCase().contains(team)) {

                                    System.out.println(
                                            sb.getYear() + " | "
                                            + sb.getSuperbowlNo() + " | "
                                            + sb.getWinner() + " vs "
                                            + sb.getLoser()
                                    );
                                }
                            }

                        } else if (searchChoice == 2) {
                            // search for superbowls hosted in a specific state
                            System.out.print("enter state: ");
                            String searchState = input.nextLine();

                            for (Superbowl sb : superbowls) {
                                if (sb.getState().equalsIgnoreCase(searchState)) {
                                    System.out.println(
                                            sb.getSuperbowlNo() + " | "
                                            + sb.getYear() + " | "
                                            + sb.getWinner()
                                    );
                                }
                            }

                        } else {
                            // handles invalid search menu input
                            System.out.println("invalid search option");
                        }
                        break;

                    case 0:
                        // exit the program cleanly
                        System.out.println("exiting program, thanks for using it");
                        break;

                    default:
                        // handles invalid main menu input
                        System.out.println("invalid choice, please try again");
                }

            } while (choice != 0);

        } catch (FileNotFoundException e) {
            // error message shown if the data file cannot be found
            System.out.println("file not found");
        }
    }
}
