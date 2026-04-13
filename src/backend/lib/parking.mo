import List "mo:core/List";
import Float "mo:core/Float";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Common "../types/common";
import ParkingTypes "../types/parking";

module {
  public func toPublic(spot : ParkingTypes.ParkingSpotInternal) : ParkingTypes.ParkingSpot {
    {
      id            = spot.id;
      ownerId       = spot.ownerId;
      name          = spot.name;
      latitude      = spot.latitude;
      longitude     = spot.longitude;
      pricePerHour  = spot.pricePerHour;
      totalSpots    = spot.totalSpots;
      availableSpots = spot.availableSpots;
      amenities     = spot.amenities;
      photoUrls     = spot.photoUrls;
      isActive      = spot.isActive;
      status        = spot.status;
      createdAt     = spot.createdAt;
      updatedAt     = spot.updatedAt;
    };
  };

  public func create(
    spots   : List.List<ParkingTypes.ParkingSpotInternal>,
    nextId  : Nat,
    ownerId : Common.UserId,
    req     : ParkingTypes.CreateSpotRequest,
    now     : Common.Timestamp,
  ) : ParkingTypes.ParkingSpotInternal {
    let spot : ParkingTypes.ParkingSpotInternal = {
      id              = nextId;
      ownerId         = ownerId;
      var name        = req.name;
      var latitude    = req.latitude;
      var longitude   = req.longitude;
      var pricePerHour = req.pricePerHour;
      var totalSpots  = req.totalSpots;
      var availableSpots = req.totalSpots;
      var amenities   = req.amenities;
      var photoUrls   = req.photoUrls;
      var isActive    = true;
      var status      = #available;
      createdAt       = now;
      var updatedAt   = now;
    };
    spots.add(spot);
    spot;
  };

  public func update(
    spot : ParkingTypes.ParkingSpotInternal,
    req  : ParkingTypes.UpdateSpotRequest,
    now  : Common.Timestamp,
  ) {
    spot.name         := req.name;
    spot.latitude     := req.latitude;
    spot.longitude    := req.longitude;
    spot.pricePerHour := req.pricePerHour;
    spot.totalSpots   := req.totalSpots;
    spot.amenities    := req.amenities;
    spot.photoUrls    := req.photoUrls;
    spot.updatedAt    := now;
  };

  public func search(
    spots : List.List<ParkingTypes.ParkingSpotInternal>,
    req   : ParkingTypes.SearchSpotsRequest,
  ) : [ParkingTypes.ParkingSpot] {
    let filtered = spots.filter(func(spot) {
      if (not spot.isActive) return false;
      switch (req.maxPrice) {
        case (?maxPrice) { if (spot.pricePerHour > maxPrice) return false };
        case null {};
      };
      // All requested amenities must be present
      for (amenity in req.amenities.vals()) {
        var found = false;
        for (a in spot.amenities.vals()) {
          if (a == amenity) found := true;
        };
        if (not found) return false;
      };
      // Geolocation radius filter
      switch (req.latitude, req.longitude, req.radiusKm) {
        case (?lat, ?lng, ?radius) {
          let dist = haversineKm(lat, lng, spot.latitude, spot.longitude);
          if (dist > radius) return false;
        };
        case _ {};
      };
      true;
    });
    filtered.map<ParkingTypes.ParkingSpotInternal, ParkingTypes.ParkingSpot>(toPublic).toArray();
  };

  public func getById(
    spots  : List.List<ParkingTypes.ParkingSpotInternal>,
    spotId : Common.SpotId,
  ) : ?ParkingTypes.ParkingSpot {
    switch (spots.find(func(s) { s.id == spotId })) {
      case (?s) ?toPublic(s);
      case null null;
    };
  };

  public func getInternalById(
    spots  : List.List<ParkingTypes.ParkingSpotInternal>,
    spotId : Common.SpotId,
  ) : ?ParkingTypes.ParkingSpotInternal {
    spots.find(func(s) { s.id == spotId });
  };

  /// Haversine distance in km between two lat/lng coordinates
  public func haversineKm(lat1 : Float, lng1 : Float, lat2 : Float, lng2 : Float) : Float {
    let r    = 6371.0; // Earth radius in km
    let dLat = (lat2 - lat1) * Float.pi / 180.0;
    let dLng = (lng2 - lng1) * Float.pi / 180.0;
    let a =
      Float.sin(dLat / 2.0) * Float.sin(dLat / 2.0) +
      Float.cos(lat1 * Float.pi / 180.0) *
      Float.cos(lat2 * Float.pi / 180.0) *
      Float.sin(dLng / 2.0) * Float.sin(dLng / 2.0);
    let c = 2.0 * Float.arctan2(Float.sqrt(a), Float.sqrt(1.0 - a));
    r * c;
  };

  // ── Sample Data Seeding ──────────────────────────────────────────────────

  /// Returns true if spots list is empty (first deploy)
  public func needsSeed(spots : List.List<ParkingTypes.ParkingSpotInternal>) : Bool {
    spots.size() == 0;
  };

  public func seedSampleSpots(
    spots      : List.List<ParkingTypes.ParkingSpotInternal>,
    startId    : Nat,
    systemPrincipal : Common.UserId,
    now        : Common.Timestamp,
  ) {
    let samples : [(Text, Float, Float, Float, Nat, [ParkingTypes.Amenity])] = [
      // NYC spots
      ("Midtown Parking Garage",         40.7549, -73.9840, 25.0, 200, [#covered, #security, #handicapped]),
      ("Times Square Underground Lot",   40.7580, -73.9855, 30.0, 150, [#covered, #twentyFourHours, #security]),
      ("Chelsea Open Lot",               40.7465, -74.0014, 18.0, 80,  [#handicapped]),
      ("Brooklyn Heights Garage",        40.6962, -73.9936, 12.0, 60,  [#covered, #evCharging]),
      ("Lower East Side Street Parking", 40.7150, -73.9857, 8.0,  40,  []),
      // LA spots
      ("Hollywood & Highland Garage",    34.1022, -118.3387, 20.0, 300, [#covered, #security, #handicapped, #valetParking]),
      ("Santa Monica Beachfront Lot",    34.0195, -118.4912, 15.0, 120, [#handicapped, #twentyFourHours]),
      ("Beverly Hills Valet",            34.0736, -118.4004, 35.0, 50,  [#valetParking, #security, #evCharging]),
      ("Downtown LA Garage",             34.0469, -118.2548, 22.0, 250, [#covered, #security, #evCharging, #handicapped]),
      ("Venice Beach Open Lot",          33.9850, -118.4695, 10.0, 80,  []),
      // Chicago spots
      ("Millennium Park Garage",         41.8827, -87.6233, 28.0, 400, [#covered, #security, #handicapped, #twentyFourHours]),
      ("Navy Pier Parking",              41.8917, -87.6086, 24.0, 200, [#security, #handicapped]),
      ("Wicker Park Lot",                41.9091, -87.6780, 12.0, 60,  [#evCharging]),
      ("Lincoln Park Garage",            41.9214, -87.6484, 16.0, 90,  [#covered, #handicapped]),
      ("O'Hare Airport Economy Lot",     41.9742, -87.9073, 18.0, 500, [#covered, #security, #handicapped, #twentyFourHours]),
    ];

    var idx = 0;
    for ((name, lat, lng, price, total, amenities) in samples.vals()) {
      let spot : ParkingTypes.ParkingSpotInternal = {
        id                 = startId + idx;
        ownerId            = systemPrincipal;
        var name           = name;
        var latitude       = lat;
        var longitude      = lng;
        var pricePerHour   = price;
        var totalSpots     = total;
        var availableSpots = total;
        var amenities      = amenities;
        var photoUrls      = [];
        var isActive       = true;
        var status         = #available;
        createdAt          = now;
        var updatedAt      = now;
      };
      spots.add(spot);
      idx += 1;
    };
  };
};
