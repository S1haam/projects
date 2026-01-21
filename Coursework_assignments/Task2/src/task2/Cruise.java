package task2;

import java.util.ArrayList;

// represents a cruise with ship, passengers and excursions
public class Cruise {

    Ship ship;
    ArrayList<Passenger> passengers = new ArrayList<>();
    ArrayList<Excursion> excursions = new ArrayList<>();

    // constructor to set ship for the cruise
    public Cruise(Ship ship) {
        this.ship = ship;
    }
}
