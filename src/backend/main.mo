import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  // Data Types
  type OrgType = {
    #company;
    #lab;
  };

  type WaitlistEntry = {
    name : Text;
    email : Text;
    organization : Text;
    orgType : OrgType;
  };

  module WaitlistEntry {
    public func compare(entry1 : WaitlistEntry, entry2 : WaitlistEntry) : Order.Order {
      switch (Text.compare(entry1.organization, entry2.organization)) {
        case (#equal) { Text.compare(entry1.name, entry2.name) };
        case (order) { order };
      };
    };

    public func compareByName(entry1 : WaitlistEntry, entry2 : WaitlistEntry) : Order.Order {
      Text.compare(entry1.name, entry2.name);
    };
  };

  // Persistent Data Structures
  let waitlist = Map.empty<Text, WaitlistEntry>();

  // Functions
  public shared ({ caller }) func addToWaitlist(name : Text, email : Text, organization : Text, orgType : OrgType) : async () {
    if (waitlist.containsKey(email)) {
      Runtime.trap("This email is already on the waitlist");
    };
    waitlist.add(
      email,
      {
        name;
        email;
        organization;
        orgType;
      },
    );
  };

  public query ({ caller }) func isOnWaitlist(email : Text) : async Bool {
    waitlist.containsKey(email);
  };

  public query ({ caller }) func getAllWaitlistEntriesByOrganization() : async [WaitlistEntry] {
    waitlist.values().toArray().sort();
  };

  public query ({ caller }) func getAllWaitlistEntriesByName() : async [WaitlistEntry] {
    waitlist.values().toArray().sort(WaitlistEntry.compareByName);
  };
};
