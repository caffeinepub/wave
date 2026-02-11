import Array "mo:core/Array";
import Iter "mo:core/Iter";

actor {
  type LandDetails = {
    taraiLevel : Float;
    yearOfAcquisition : Nat16;
    soilTexture : SoilTexture;
    landTopology : LandTopology;
    landTitle : LandTitle;
    irrigationSource : IrrigationSource;
    proxToFarmersGroup : ProxFirstCohort;
    tractRental : CurrentTractRental;
  };

  type LoanStatus = {
    #pending;
    #approved;
    #rejected;
  };

  type Collateral = {
    landDetails : LandDetails;
    loanStatus : LoanStatus;
  };

  type SoilTexture = {
    #sandy;
    #clay;
    #silt;
    #loamy;
  };

  type LandTopology = {
    #flat;
    #sloped;
    #hilly;
  };

  type LandTitle = {
    #owned;
    #leased;
    #inherited;
  };

  type IrrigationSource = {
    #well;
    #river;
    #canal;
    #rain_fed;
  };

  type ProxFirstCohort = {
    #within5km;
    #within10km;
    #over10km;
  };

  type CurrentTractRental = {
    status : StatusType;
    rent : ?RentType;
  };

  type RentType = {
    amount : Nat;
    duration : DurationType;
    nonSeasRent : ?NonSeasonType;
  };

  type DurationType = {
    #seasonal;
    #yearly;
    #monthly;
  };

  type NonSeasonType = {
    #offConsistent;
    #offVariable;
  };

  type StatusType = {
    #rented;
    #available;
  };

  var collaterals : [Collateral] = [];

  public query ({ caller }) func getLandAcquiredAsCollateral() : async [LandDetails] {
    Array.fromIter<LandDetails>(
      collaterals.values().filter(
        func(collateral) {
          switch (collateral.loanStatus) {
            case (#pending) { true };
            case (_) { false };
          };
        }
      ).map(func(collateral) { collateral.landDetails })
    );
  };

  // This function is for testing and populating the collaterals array.
  public shared ({ caller }) func addCollateral(landDetails : LandDetails, loanStatus : LoanStatus) : async () {
    let newCollateral : Collateral = {
      landDetails;
      loanStatus;
    };
    collaterals := collaterals.concat([newCollateral]);
  };
};
