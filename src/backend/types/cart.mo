import CommonTypes "common";

module {
  public type ProductId = CommonTypes.ProductId;
  public type UserId = CommonTypes.UserId;

  public type CartItem = {
    productId : ProductId;
    quantity : Nat;
    size : Text;
    color : Text;
  };

  public type Cart = {
    userId : UserId;
    items : [CartItem];
    updatedAt : Int;
  };
};
