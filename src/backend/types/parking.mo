import Common "common";

module {
  public type Amenity = {
    #evCharging;
    #covered;
    #handicapped;
    #security;
    #valetParking;
    #twentyFourHours;
  };

  public type AvailabilityStatus = {
    #available;
    #occupied;
    #maintenance;
  };

  // Internal mutable state for a parking spot
  public type ParkingSpotInternal = {
    id : Common.SpotId;
    ownerId : Common.UserId;
    var name : Text;
    var latitude : Float;
    var longitude : Float;
    var pricePerHour : Float;
    var totalSpots : Nat;
    var availableSpots : Nat;
    var amenities : [Amenity];
    var photoUrls : [Text];
    var isActive : Bool;
    var status : AvailabilityStatus;
    createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
  };

  // Shared (public API) type — no var fields, no mutable containers
  public type ParkingSpot = {
    id : Common.SpotId;
    ownerId : Common.UserId;
    name : Text;
    latitude : Float;
    longitude : Float;
    pricePerHour : Float;
    totalSpots : Nat;
    availableSpots : Nat;
    amenities : [Amenity];
    photoUrls : [Text];
    isActive : Bool;
    status : AvailabilityStatus;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type CreateSpotRequest = {
    name : Text;
    latitude : Float;
    longitude : Float;
    pricePerHour : Float;
    totalSpots : Nat;
    amenities : [Amenity];
    photoUrls : [Text];
  };

  public type UpdateSpotRequest = {
    id : Common.SpotId;
    name : Text;
    latitude : Float;
    longitude : Float;
    pricePerHour : Float;
    totalSpots : Nat;
    amenities : [Amenity];
    photoUrls : [Text];
  };

  public type SearchSpotsRequest = {
    maxPrice : ?Float;
    amenities : [Amenity];
    latitude : ?Float;
    longitude : ?Float;
    radiusKm : ?Float;
  };
};
