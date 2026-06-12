import java.util.*;

public class RanchoLlaneroBackend {
    public static void main(String[] args) {
        ArrayList<String> pedido = new ArrayList<>();
        pedido.add("Carne Llanera");
        pedido.add("Costilla BBQ");

        System.out.println("=== Rancho Llanero Premium ===");
        pedido.forEach(System.out::println);
    }
}
