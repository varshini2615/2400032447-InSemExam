

public class OperatorDemo {
    public static void main(String[] args) {
        int a = 10, b = 5;

        System.out.println("Arithmetic Operators:");
        System.out.println("a + b = " + (a + b));
        System.out.println("a - b = " + (a - b));
        System.out.println("a * b = " + (a * b));
        System.out.println("a / b = " + (a / b));
        System.out.println("a % b = " + (a % b));

        System.out.println("\nRelational Operators:");
        System.out.println("a == b : " + (a == b));
        System.out.println("a != b : " + (a != b));
        System.out.println("a > b  : " + (a > b));
        System.out.println("a < b  : " + (a < b));
        System.out.println("a >= b : " + (a >= b));
        System.out.println("a <= b : " + (a <= b));

        System.out.println("\nLogical Operators:");
        boolean x = true, y = false;
        System.out.println("x && y : " + (x && y));
        System.out.println("x || y : " + (x || y));
        System.out.println("!x     : " + (!x));

        System.out.println("\nAssignment Operators:");
        int c = 10;
        c += 5;
        System.out.println("c = 5 + 5: " + c);

        System.out.println("\nUnary Operators:");
        int d = 7;
        System.out.println("d = " + d);
        System.out.println("++d = " + (++d));
        System.out.println("d++ = " + (d++));
        System.out.println("After d++: " + d);

        System.out.println("\nTernary Operator:");
        int max = (a > b) ? a : b;
        System.out.println("Maximum of a and b is: " + max);

        System.out.println("\ninstanceof Operator:");
        String name = "Java";
        System.out.println("Is 'name' a String? " + (name instanceof String));
    }
}
