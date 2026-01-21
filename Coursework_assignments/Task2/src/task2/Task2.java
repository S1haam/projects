package task2;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

// main class for task 2
// this class controls the program flow and menu system
public class Task2 {

    // main method where the program starts running
    public static void main(String[] args) {

        // scanner used to read all user input from the console
        Scanner input = new Scanner(System.in);

        // create the ship and cruise objects used by the system
        Ship ship = new Ship("Indian Ocean Star");
        Cruise cruise = new Cruise(ship);

        // create ports used for excursions
        Port mombasa = new Port("Mombasa");
        Port zanzibar = new Port("Zanzibar");

        // create two cabins, one standard and one suite
        Cabin standardCabin = new StandardCabin(101, true);
        Cabin suiteCabin = new Suite(201, true);

        // create passengers and assign them to cabins
        Passenger ayaan = new Passenger("Ayaan", standardCabin);
        Passenger mohamed = new Passenger("Mohamed", standardCabin);
        Passenger safiya = new Passenger("Safiya", suiteCabin);

        // add passengers to the cabin occupant lists
        standardCabin.occupants.add(ayaan);
        standardCabin.occupants.add(mohamed);
        suiteCabin.occupants.add(safiya);

        // add passengers to the cruise passenger list
        cruise.passengers.add(ayaan);
        cruise.passengers.add(mohamed);
        cruise.passengers.add(safiya);

        // create excursions with a capacity limit
        Excursion e1 = new Excursion("Day 2", mombasa, 2);
        Excursion e2 = new Excursion("Day 4", zanzibar, 3);

        // add excursions to the cruise
        cruise.excursions.add(e1);
        cruise.excursions.add(e2);

        // variable used to store menu choice
        int choice;

        // menu loop runs until the user chooses to exit
        do {
            System.out.println("\n-----------------------");
            System.out.println(" cruise management menu");
            System.out.println("-----------------------");
            System.out.println("1. display cruise info");
            System.out.println("2. display excursion info");
            System.out.println("3. display passenger info");
            System.out.println("4. book excursion");
            System.out.println("5. change passenger cabin");
            System.out.println("0. exit");
            System.out.print("enter choice: ");

            // read user menu choice
            choice = input.nextInt();
            input.nextLine(); // clear input buffer

            switch (choice) {

                case 1:
                    // shows basic cruise information
                    System.out.println("\nship: " + cruise.ship.name);
                    System.out.println("passengers: " + cruise.passengers.size());

                    // display excursion availability
                    for (Excursion ex : cruise.excursions) {
                        int spacesLeft = ex.capacity - ex.passengers.size();
                        System.out.println(
                                ex.day + " - " + ex.port.name +
                                " (spaces left: " + spacesLeft + ")"
                        );
                    }
                    break;

                case 2:
                    // shows details of a selected excursion
                    for (int i = 0; i < cruise.excursions.size(); i++) {
                        System.out.println(
                                i + ": " +
                                cruise.excursions.get(i).day + " - " +
                                cruise.excursions.get(i).port.name
                        );
                    }

                    System.out.print("select excursion: ");
                    int exIndex = input.nextInt();
                    input.nextLine();

                    Excursion selectedEx = cruise.excursions.get(exIndex);

                    // collect passenger names attending the excursion
                    ArrayList<String> names = new ArrayList<>();
                    for (Passenger p : selectedEx.passengers) {
                        names.add(p.name);
                    }

                    // sort names alphabetically
                    Collections.sort(names);

                    System.out.println("passengers:");
                    for (String n : names) {
                        System.out.println(n);
                    }
                    break;

                case 3:
                    // display passenger details
                    ArrayList<String> passengerNames = new ArrayList<>();
                    for (Passenger p : cruise.passengers) {
                        passengerNames.add(p.name);
                    }

                    // sort passenger names alphabetically
                    Collections.sort(passengerNames);

                    for (String n : passengerNames) {
                        System.out.println(n);
                    }

                    System.out.print("enter passenger name: ");
                    String searchName = input.nextLine();

                    // find and display selected passenger info
                    for (Passenger p : cruise.passengers) {
                        if (p.name.equalsIgnoreCase(searchName)) {
                            System.out.println("name: " + p.name);
                            System.out.println("cabin: " + p.cabin.number);

                            System.out.println("cabin mates:");
                            for (Passenger mate : p.cabin.occupants) {
                                if (!mate.name.equals(p.name)) {
                                    System.out.println(mate.name);
                                }
                            }

                            System.out.println("excursions:");
                            if (p.excursions.isEmpty()) {
                                System.out.println("none");
                            } else {
                                for (Excursion ex : p.excursions) {
                                    System.out.println(ex.day + " - " + ex.port.name);
                                }
                            }
                        }
                    }
                    break;

                case 4:
                    // book an excursion for a passenger
                    System.out.print("enter passenger name: ");
                    String pname = input.nextLine();

                    Passenger selectedPassenger = null;
                    for (Passenger p : cruise.passengers) {
                        if (p.name.equalsIgnoreCase(pname)) {
                            selectedPassenger = p;
                        }
                    }

                    if (selectedPassenger != null) {
                        for (int i = 0; i < cruise.excursions.size(); i++) {
                            System.out.println(
                                    i + ": " +
                                    cruise.excursions.get(i).day + " - " +
                                    cruise.excursions.get(i).port.name
                            );
                        }

                        System.out.print("select excursion: ");
                        int eChoice = input.nextInt();
                        input.nextLine();

                        Excursion chosen = cruise.excursions.get(eChoice);

                        // check if there is space left
                        if (chosen.passengers.size() < chosen.capacity) {
                            chosen.passengers.add(selectedPassenger);
                            selectedPassenger.excursions.add(chosen);
                            System.out.println("excursion booked");
                        } else {
                            System.out.println("excursion is full");
                        }
                    }
                    break;

                case 5:
                    // move a passenger to a different cabin
                    System.out.print("enter passenger name: ");
                    String moveName = input.nextLine();

                    Passenger movePassenger = null;
                    for (Passenger p : cruise.passengers) {
                        if (p.name.equalsIgnoreCase(moveName)) {
                            movePassenger = p;
                        }
                    }

                    if (movePassenger != null) {
                        Cabin oldCabin = movePassenger.cabin;
                        oldCabin.occupants.remove(movePassenger);
                        movePassenger.cabin = suiteCabin;
                        suiteCabin.occupants.add(movePassenger);
                        System.out.println("cabin changed");
                    }
                    break;

                case 0:
                    // exit the program
                    System.out.println("exiting program");
                    break;

                default:
                    // handles invalid menu input
                    System.out.println("invalid choice");
            }

        } while (choice != 0);
    }
}
