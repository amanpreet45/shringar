import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/cart";

module {
  public type Cart = Types.Cart;
  public type CartItem = Types.CartItem;
  public type UserId = Types.UserId;

  func emptyCart(userId : UserId) : Cart {
    { userId; items = []; updatedAt = Time.now() };
  };

  public func getCart(carts : Map.Map<UserId, Cart>, userId : UserId) : Cart {
    switch (carts.get(userId)) {
      case (?cart) { cart };
      case null { emptyCart(userId) };
    };
  };

  public func addItem(carts : Map.Map<UserId, Cart>, userId : UserId, item : CartItem) {
    let existing = getCart(carts, userId);
    // Check if same product+size+color already in cart — update quantity
    let found = existing.items.find(func(i) {
      i.productId == item.productId and i.size == item.size and i.color == item.color
    });
    let newItems = switch (found) {
      case (?_) {
        existing.items.map(func(i : CartItem) : CartItem {
          if (i.productId == item.productId and i.size == item.size and i.color == item.color) {
            { i with quantity = i.quantity + item.quantity }
          } else { i }
        })
      };
      case null {
        existing.items.concat([item])
      };
    };
    carts.add(userId, { existing with items = newItems; updatedAt = Time.now() });
  };

  public func removeItem(carts : Map.Map<UserId, Cart>, userId : UserId, productId : Nat, size : Text, color : Text) {
    let existing = getCart(carts, userId);
    let newItems = existing.items.filter(func(i) {
      not (i.productId == productId and i.size == size and i.color == color)
    });
    carts.add(userId, { existing with items = newItems; updatedAt = Time.now() });
  };

  public func updateQuantity(carts : Map.Map<UserId, Cart>, userId : UserId, productId : Nat, size : Text, color : Text, quantity : Nat) {
    let existing = getCart(carts, userId);
    let newItems = if (quantity == 0) {
      existing.items.filter(func(i) {
        not (i.productId == productId and i.size == size and i.color == color)
      })
    } else {
      existing.items.map(func(i : CartItem) : CartItem {
        if (i.productId == productId and i.size == size and i.color == color) {
          { i with quantity }
        } else { i }
      })
    };
    carts.add(userId, { existing with items = newItems; updatedAt = Time.now() });
  };

  public func clearCart(carts : Map.Map<UserId, Cart>, userId : UserId) {
    carts.add(userId, emptyCart(userId));
  };
};
