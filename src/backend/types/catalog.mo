import CommonTypes "common";

module {
  public type ProductId = CommonTypes.ProductId;
  public type Category = CommonTypes.Category;

  public type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    category : Category;
    brand : Text;
    originalPrice : Nat;
    discountedPrice : Nat;
    discountPercent : Nat;
    images : [Text];
    sizes : [Text];
    colors : [Text];
    fabric : Text;
    ratingAvg : Nat;
    ratingCount : Nat;
    inStock : Bool;
  };

  public type ProductFilter = {
    category : ?Category;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    size : ?Text;
    color : ?Text;
    minRating : ?Nat;
    keyword : ?Text;
  };
};
