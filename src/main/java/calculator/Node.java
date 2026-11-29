package calculator;

import lombok.Getter;
import lombok.Setter;

@Getter@Setter
public abstract class Node {
    Node left;
    Node right;
    public abstract double getValue();
}
