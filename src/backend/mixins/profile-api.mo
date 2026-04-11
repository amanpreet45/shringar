import Map "mo:core/Map";
import ProfileLib "../lib/profile";
import ProfileTypes "../types/profile";

mixin (profiles : Map.Map<ProfileTypes.UserId, ProfileTypes.UserProfile>) {
  public shared ({ caller }) func saveProfile(profile : ProfileTypes.UserProfile) : async () {
    ProfileLib.saveProfile(profiles, { profile with userId = caller })
  };

  public query ({ caller }) func getMyProfile() : async ?ProfileTypes.UserProfile {
    ProfileLib.getProfile(profiles, caller)
  };
};
