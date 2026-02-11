import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RentType {
    duration: DurationType;
    nonSeasRent?: NonSeasonType;
    amount: bigint;
}
export interface LandDetails {
    tractRental: CurrentTractRental;
    landTitle: LandTitle;
    proxToFarmersGroup: ProxFirstCohort;
    taraiLevel: number;
    soilTexture: SoilTexture;
    irrigationSource: IrrigationSource;
    landTopology: LandTopology;
    yearOfAcquisition: number;
}
export interface CurrentTractRental {
    status: StatusType;
    rent?: RentType;
}
export enum DurationType {
    seasonal = "seasonal",
    monthly = "monthly",
    yearly = "yearly"
}
export enum IrrigationSource {
    canal = "canal",
    well = "well",
    rain_fed = "rain_fed",
    river = "river"
}
export enum LandTitle {
    owned = "owned",
    inherited = "inherited",
    leased = "leased"
}
export enum LandTopology {
    hilly = "hilly",
    flat = "flat",
    sloped = "sloped"
}
export enum LoanStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum NonSeasonType {
    offConsistent = "offConsistent",
    offVariable = "offVariable"
}
export enum ProxFirstCohort {
    over10km = "over10km",
    within10km = "within10km",
    within5km = "within5km"
}
export enum SoilTexture {
    clay = "clay",
    silt = "silt",
    sandy = "sandy",
    loamy = "loamy"
}
export enum StatusType {
    rented = "rented",
    available = "available"
}
export interface backendInterface {
    addCollateral(landDetails: LandDetails, loanStatus: LoanStatus): Promise<void>;
    getLandAcquiredAsCollateral(): Promise<Array<LandDetails>>;
}
