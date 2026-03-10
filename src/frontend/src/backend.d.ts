import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WaitlistEntry {
    orgType: OrgType;
    name: string;
    email: string;
    organization: string;
}
export enum OrgType {
    lab = "lab",
    company = "company"
}
export interface backendInterface {
    addToWaitlist(name: string, email: string, organization: string, orgType: OrgType): Promise<void>;
    getAllWaitlistEntriesByName(): Promise<Array<WaitlistEntry>>;
    getAllWaitlistEntriesByOrganization(): Promise<Array<WaitlistEntry>>;
    isOnWaitlist(email: string): Promise<boolean>;
}
