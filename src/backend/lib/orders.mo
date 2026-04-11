import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/orders";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";

module {
  public type Order = Types.Order;
  public type OrderId = Types.OrderId;
  public type UserId = Types.UserId;
  public type PlaceOrderRequest = Types.PlaceOrderRequest;
  public type Cart = CartTypes.Cart;
  public type Product = CatalogTypes.Product;

  public func placeOrder(
    orders : List.List<Order>,
    products : List.List<Product>,
    cart : Cart,
    req : PlaceOrderRequest,
    userId : UserId,
    orderId : OrderId,
  ) : Order {
    // Build order items from cart items, looking up product name and price
    let orderItems : [Types.OrderItem] = cart.items.map<CartTypes.CartItem, Types.OrderItem>(func(item) {
      let product = products.find(func(p) { p.id == item.productId });
      switch (product) {
        case (?p) {
          {
            productId = item.productId;
            productName = p.name;
            quantity = item.quantity;
            price = p.discountedPrice;
            size = item.size;
            color = item.color;
          }
        };
        case null {
          {
            productId = item.productId;
            productName = "Unknown Product";
            quantity = item.quantity;
            price = 0;
            size = item.size;
            color = item.color;
          }
        };
      };
    });

    let totalAmount = orderItems.foldLeft(0, func(acc, item) {
      acc + (item.price * item.quantity)
    });

    let now = Time.now();
    let order : Order = {
      id = orderId;
      userId;
      items = orderItems;
      totalAmount;
      shippingAddress = req.shippingAddress;
      paymentMethod = req.paymentMethod;
      status = #pending;
      createdAt = now;
      updatedAt = now;
    };
    orders.add(order);
    order;
  };

  public func getOrdersByUser(orders : List.List<Order>, userId : UserId) : [Order] {
    orders.filter(func(o) { o.userId == userId }).toArray();
  };

  public func getOrderById(orders : List.List<Order>, orderId : OrderId) : ?Order {
    orders.find(func(o) { o.id == orderId });
  };

  public func updateOrderStatus(orders : List.List<Order>, orderId : OrderId, status : Types.OrderStatus) {
    let now = Time.now();
    orders.mapInPlace(func(o) {
      if (o.id == orderId) { { o with status; updatedAt = now } } else { o }
    });
  };
};
