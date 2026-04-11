import Map "mo:core/Map";
import Types "../types/profile";

module {
  public type UserProfile = Types.UserProfile;
  public type UserId = Types.UserId;
  public type Address = Types.Address;

  public func getProfile(profiles : Map.Map<UserId, UserProfile>, userId : UserId) : ?UserProfile {
    profiles.get(userId);
  };

  public func saveProfile(profiles : Map.Map<UserId, UserProfile>, profile : UserProfile) {
    profiles.add(profile.userId, profile);
  };
};
