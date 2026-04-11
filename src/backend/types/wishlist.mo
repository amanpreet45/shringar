import CommonTypes "common";

module {
  public type ProductId = CommonTypes.ProductId;
  public type UserId = CommonTypes.UserId;

  public type Wishlist = {
    userId : UserId;
    productIds : [ProductId];
  };
};
