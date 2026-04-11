import CommonTypes "common";
import OrderTypes "orders";

module {
  public type UserId = CommonTypes.UserId;
  public type Address = OrderTypes.Address;

  public type UserProfile = {
    userId : UserId;
    name : Text;
    email : Text;
    phone : Text;
    addresses : [Address];
    createdAt : Int;
  };
};
