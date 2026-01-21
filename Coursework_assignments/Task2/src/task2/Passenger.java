package task2;

import java.util.ArrayList;

// represents a passenger on the cruise
public class Passenger {

    String name;
    Cabin cabin;
    ArrayList<Excursion> excursions = new ArrayList<>();

    // constructor to set passenger name and cabin
    public Passenger(String name, Cabin cabin) {
        this.name = name;
        this.cabin = cabin;
    }
}
