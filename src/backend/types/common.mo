module {
  public type ProductId = Nat;
  public type OrderId = Nat;
  public type UserId = Principal;
  public type Timestamp = Int;

  public type Category = {
    #ethnic;
    #saree;
    #kurta;
    #salwar;
    #partyWear;
    #casual;
  };

  public type OrderStatus = {
    #pending;
    #confirmed;
    #shipped;
    #delivered;
    #cancelled;
  };

  public type PaymentMethod = {
    #cod;
    #upi;
    #card;
    #netBanking;
  };
};
