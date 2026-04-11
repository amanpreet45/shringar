import List "mo:core/List";
import Map "mo:core/Map";
import CatalogTypes "types/catalog";
import CartTypes "types/cart";
import WishlistTypes "types/wishlist";
import OrderTypes "types/orders";
import ProfileTypes "types/profile";
import CatalogMixin "mixins/catalog-api";
import CartMixin "mixins/cart-api";
import WishlistMixin "mixins/wishlist-api";
import OrdersMixin "mixins/orders-api";
import ProfileMixin "mixins/profile-api";
import CatalogLib "lib/catalog";

actor {
  let products = List.empty<CatalogTypes.Product>();
  let nextProductId : Nat = 0;
  let carts = Map.empty<CartTypes.UserId, CartTypes.Cart>();
  let wishlists = Map.empty<WishlistTypes.UserId, WishlistTypes.Wishlist>();
  let orders = List.empty<OrderTypes.Order>();
  let profiles = Map.empty<ProfileTypes.UserId, ProfileTypes.UserProfile>();

  // Seed sample products at startup
  CatalogLib.seedProducts(products);

  include CatalogMixin(products, nextProductId);
  include CartMixin(carts);
  include WishlistMixin(wishlists);
  include OrdersMixin(orders, carts, products);
  include ProfileMixin(profiles);
};
