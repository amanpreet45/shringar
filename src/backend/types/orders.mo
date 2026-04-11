import CommonTypes "common";
import CartTypes "cart";

module {
  public type OrderId = CommonTypes.OrderId;
  public type UserId = CommonTypes.UserId;
  public type OrderStatus = CommonTypes.OrderStatus;
  public type PaymentMethod = CommonTypes.PaymentMethod;
  public type CartItem = CartTypes.CartItem;

  public type Address = {
    fullName : Text;
    line1 : Text;
    line2 : Text;
    city : Text;
    state : Text;
    pincode : Text;
    phone : Text;
  };

  public type OrderItem = {
    productId : Nat;
    productName : Text;
    quantity : Nat;
    price : Nat;
    size : Text;
    color : Text;
  };

  public type Order = {
    id : OrderId;
    userId : UserId;
    items : [OrderItem];
    totalAmount : Nat;
    shippingAddress : Address;
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  public type PlaceOrderRequest = {
    shippingAddress : Address;
    paymentMethod : PaymentMethod;
  };
};
