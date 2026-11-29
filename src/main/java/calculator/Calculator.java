package calculator;

public class Calculator {

    Node root;

    private Calculator(){}

    public static Calculator getInstance(){
        return new Calculator();
    }

    Calculator with(Leaf leaf){
        if(root == null) {
            root = leaf;
        } else if(root instanceof Operation){
            root.setRight(leaf);
        } else {
            throw new UnsupportedOperationException();
        }
        return this;
    }

    Calculator with(Operation operation){
        if(root == null){
            throw new UnsupportedOperationException();
        }
        operation.setLeft(root);
        root = operation;
        return this;
    }
    Number calculate() {
        if(root == null){
            throw new UnsupportedOperationException();
        }
        return root.getValue();
    }
}
