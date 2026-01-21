package task2;

import java.util.ArrayList;

// represents an excursion during the cruise
public class Excursion {

    String day;
    Port port;
    int capacity;
    ArrayList<Passenger> passengers = new ArrayList<>();

    // constructor to set excursion details
    public Excursion(String day, Port port, int capacity) {
        this.day = day;
        this.port = port;
        this.capacity = capacity;
    }
}
