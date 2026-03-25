import { ParkingEvent, ParkingRecord, UserProfile } from "./types";

export const seededProfile: UserProfile = {
  fullName: "Demo User",
  email: "demo@mallapp.edu",
  primaryPlate: "ABC-2419"
};

export const seededRecords: ParkingRecord[] = [
  {
    id: "r1",
    plate: "ABC-2419",
    floor: "B2",
    spot: "B2-041",
    createdAt: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
    source: "camera-simulated"
  },
  {
    id: "r2",
    plate: "JXK-9001",
    floor: "P1",
    spot: "P1-112",
    createdAt: new Date(Date.now() - 1000 * 60 * 220).toISOString(),
    source: "manual"
  }
];

export const seededEvents: ParkingEvent[] = [
  {
    id: "e1",
    floor: "B2",
    spot: "B2-041",
    timestamp: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
    eventType: "parked"
  },
  {
    id: "e2",
    floor: "P1",
    spot: "P1-112",
    timestamp: new Date(Date.now() - 1000 * 60 * 220).toISOString(),
    eventType: "parked"
  },
  {
    id: "e3",
    floor: "P1",
    spot: "P1-112",
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    eventType: "retrieved"
  }
];
