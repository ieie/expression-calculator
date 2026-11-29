package calculator;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
public class Leaf extends Node {

    private final double value;

    public static Leaf of(String s) {
        return new Leaf(Double.parseDouble(s));
    }
    public static Leaf of(Double d) {
        return new Leaf(d);
    }

    @Override
    public double getValue() {
        return value;
    }
}
