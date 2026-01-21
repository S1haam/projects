package task2;

import java.util.ArrayList;

// base class for all cabin types
public class Cabin {

    int number;
    ArrayList<Passenger> occupants = new ArrayList<>();

    // constructor to set cabin number
    public Cabin(int number) {
        this.number = number;
    }
}
