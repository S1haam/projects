package task2;

// standard cabin with optional sea view
public class StandardCabin extends Cabin {

    boolean hasSeaView;

    public StandardCabin(int number, boolean hasSeaView) {
        super(number);
        this.hasSeaView = hasSeaView;
    }
}
