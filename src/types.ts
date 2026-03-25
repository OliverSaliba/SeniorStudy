export type PlateInputSource = "manual" | "camera-simulated";

export type ParkingRecord = {
  id: string;
  plate: string;
  floor: string;
  spot: string;
  createdAt: string;
  source: PlateInputSource;
};

export type ParkingEvent = {
  id: string;
  floor: string;
  spot: string;
  timestamp: string;
  eventType: "parked" | "retrieved";
};

export type UserProfile = {
  fullName: string;
  email: string;
  primaryPlate: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: string;
};
