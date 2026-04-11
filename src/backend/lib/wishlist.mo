import Map "mo:core/Map";
import Types "../types/wishlist";

module {
  public type Wishlist = Types.Wishlist;
  public type UserId = Types.UserId;
  public type ProductId = Types.ProductId;

  func emptyWishlist(userId : UserId) : Wishlist {
    { userId; productIds = [] };
  };

  public func getWishlist(wishlists : Map.Map<UserId, Wishlist>, userId : UserId) : Wishlist {
    switch (wishlists.get(userId)) {
      case (?wl) { wl };
      case null { emptyWishlist(userId) };
    };
  };

  public func addProduct(wishlists : Map.Map<UserId, Wishlist>, userId : UserId, productId : ProductId) {
    let existing = getWishlist(wishlists, userId);
    // Avoid duplicates
    let alreadyIn = existing.productIds.find(func(id) { id == productId });
    switch (alreadyIn) {
      case (?_) { }; // already in wishlist, nothing to do
      case null {
        wishlists.add(userId, { existing with productIds = existing.productIds.concat([productId]) });
      };
    };
  };

  public func removeProduct(wishlists : Map.Map<UserId, Wishlist>, userId : UserId, productId : ProductId) {
    let existing = getWishlist(wishlists, userId);
    let newIds = existing.productIds.filter(func(id) { id != productId });
    wishlists.add(userId, { existing with productIds = newIds });
  };
};
