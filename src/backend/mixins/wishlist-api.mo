import Map "mo:core/Map";
import WishlistLib "../lib/wishlist";
import WishlistTypes "../types/wishlist";

mixin (wishlists : Map.Map<WishlistTypes.UserId, WishlistTypes.Wishlist>) {
  public shared ({ caller }) func addToWishlist(productId : WishlistTypes.ProductId) : async () {
    WishlistLib.addProduct(wishlists, caller, productId)
  };

  public shared ({ caller }) func removeFromWishlist(productId : WishlistTypes.ProductId) : async () {
    WishlistLib.removeProduct(wishlists, caller, productId)
  };

  public query ({ caller }) func getWishlist() : async WishlistTypes.Wishlist {
    WishlistLib.getWishlist(wishlists, caller)
  };
};
