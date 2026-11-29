package calculator;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
public class Operation extends Node {

    private final OperationType operationType;

    public static Operation of(String s){
        return new Operation(OperationType.bySign(s));
    }

    @Override
    public double getValue() {
        return switch (operationType) {
            case ADD -> getLeft().getValue() + getRight().getValue();
            case DIVIDE -> {
                if (0.0 == getRight().getValue())
                    throw new IllegalArgumentException("Can not be <0>");
                yield getLeft().getValue() / getRight().getValue();
            }
            case SUBTRACT -> getLeft().getValue() - getRight().getValue();
            case MULTIPLY -> getLeft().getValue() * getRight().getValue();
        };
    }

    @Getter
    @RequiredArgsConstructor
    enum OperationType {
        SUBTRACT("-"),
        MULTIPLY("*"),
        ADD("+"),
        DIVIDE("/");

        private final String sign;

        private static final Map<String, OperationType> typeMap = new HashMap<>(){{
            put(SUBTRACT.getSign(), SUBTRACT);
            put(MULTIPLY.getSign(), MULTIPLY);
            put(ADD.getSign(), ADD);
            put(DIVIDE.getSign(), DIVIDE);
        }};

        public static OperationType bySign(String sign){
            return typeMap.get(sign);
        }
    }
}
