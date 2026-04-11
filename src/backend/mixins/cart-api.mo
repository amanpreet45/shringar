import Map "mo:core/Map";
import CartLib "../lib/cart";
import CartTypes "../types/cart";

mixin (carts : Map.Map<CartTypes.UserId, CartTypes.Cart>) {
  public shared ({ caller }) func addToCart(item : CartTypes.CartItem) : async () {
    CartLib.addItem(carts, caller, item)
  };

  public shared ({ caller }) func removeFromCart(productId : Nat, size : Text, color : Text) : async () {
    CartLib.removeItem(carts, caller, productId, size, color)
  };

  public shared ({ caller }) func updateCartQuantity(productId : Nat, size : Text, color : Text, quantity : Nat) : async () {
    CartLib.updateQuantity(carts, caller, productId, size, color, quantity)
  };

  public shared ({ caller }) func clearCart() : async () {
    CartLib.clearCart(carts, caller)
  };

  public query ({ caller }) func getCart() : async CartTypes.Cart {
    CartLib.getCart(carts, caller)
  };
};
