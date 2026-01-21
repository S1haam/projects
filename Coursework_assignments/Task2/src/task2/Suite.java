package task2;

// suite cabin with balcony
public class Suite extends Cabin {

    boolean hasBalcony;

    public Suite(int number, boolean hasBalcony) {
        super(number);
        this.hasBalcony = hasBalcony;
    }
}
