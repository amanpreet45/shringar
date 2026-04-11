import List "mo:core/List";
import Map "mo:core/Map";
import OrdersLib "../lib/orders";
import CartLib "../lib/cart";
import OrderTypes "../types/orders";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

mixin (
  orders : List.List<OrderTypes.Order>,
  carts : Map.Map<CartTypes.UserId, CartTypes.Cart>,
  products : List.List<CatalogTypes.Product>,
) {
  public shared ({ caller }) func placeOrder(req : OrderTypes.PlaceOrderRequest) : async OrderTypes.Order {
    let cart = CartLib.getCart(carts, caller);
    if (cart.items.size() == 0) {
      Runtime.trap("Cart is empty");
    };
    let orderId = orders.size() + 1;
    let order = OrdersLib.placeOrder(orders, products, cart, req, caller, orderId);
    CartLib.clearCart(carts, caller);
    order
  };

  public query ({ caller }) func getMyOrders() : async [OrderTypes.Order] {
    OrdersLib.getOrdersByUser(orders, caller)
  };

  public query func getOrder(orderId : CommonTypes.OrderId) : async ?OrderTypes.Order {
    OrdersLib.getOrderById(orders, orderId)
  };
};
