import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Message = {
    id : Nat;
    content : Text;
    timestamp : Int;
  };

  let messages = List.empty<Message>();
  var nextId = 0;

  let maxLength = 280;

  func validateMessage(message : Text) {
    if (message.size() == 0) {
      Runtime.trap("Message cannot be empty.");
    };

    if (message.size() > maxLength) {
      Runtime.trap("Message cannot be longer than 280 characters.");
    };
  };

  public shared ({ caller }) func sendMessage(text : Text) : async () {
    validateMessage(text);
    let newMessage : Message = {
      id = nextId;
      content = text;
      timestamp = Time.now();
    };
    messages.add(newMessage);
    nextId += 1;
  };

  public query ({ caller }) func getMessages() : async [Message] {
    messages.toArray();
  };

  public query ({ caller }) func getMaxLength() : async Nat {
    maxLength;
  };
};
