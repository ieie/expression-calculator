package calculator

import spock.lang.Specification

class CalculatorSpec extends Specification {

    def "add"() {
        expect:

        Calculator.getInstance()
                .with(Leaf.of(left))
                .with(Operation.of(operator))
                .with(Leaf.of(right))
                .calculate() == result

        where:
        left | operator | right | result
        3    | "+"      | 3     | 6
        3    | "+"      | 7     | 10
        31   | "+"      | 39    | 70
    }

    def "subtract"() {
        expect:

        Calculator.getInstance()
                .with(Leaf.of(left))
                .with(Operation.of(operator))
                .with(Leaf.of(right))
                .calculate() == result
        where:
        left | operator | right | result
        3    | "-"      | 3     | 0
        3    | "-"      | 7     | -4
        39   | "-"      | 31    | 8
    }

    def "multiply"() {
        expect:

        Calculator.getInstance()
                .with(Leaf.of(left))
                .with(Operation.of(operator))
                .with(Leaf.of(right))
                .calculate() == result
        where:
        left | operator | right | result
        3    | "*"      | 3     | 9
        3    | "*"      | 7     | 21
        31   | "*"      | 39    | 1209
        0    | "*"      | 39    | 0

    }
}
