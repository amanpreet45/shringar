import List "mo:core/List";
import CatalogLib "../lib/catalog";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

mixin (
  products : List.List<CatalogTypes.Product>,
  nextProductId : Nat,
) {
  // Seed sample products on first call if list is empty
  public query func getProducts() : async [CatalogTypes.Product] {
    CatalogLib.getAllProducts(products)
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getProductById(products, id)
  };

  public query func searchProducts(keyword : Text) : async [CatalogTypes.Product] {
    CatalogLib.searchProducts(products, keyword)
  };

  public query func filterProducts(filter : CatalogTypes.ProductFilter) : async [CatalogTypes.Product] {
    CatalogLib.filterProducts(products, filter)
  };
};
