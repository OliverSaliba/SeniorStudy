import React, { createContext, useContext, useMemo, useState } from "react";
import { seededEvents, seededProfile, seededRecords } from "./mockData";
import { ChatMessage, ParkingEvent, ParkingRecord, PlateInputSource, UserProfile } from "./types";

type DashboardSummary = {
  totalActivity: number;
  busiestSpots: Array<{ label: string; count: number }>;
  busiestHours: Array<{ label: string; count: number }>;
};

type AppStore = {
  profile: UserProfile;
  records: ParkingRecord[];
  events: ParkingEvent[];
  chat: ChatMessage[];
  saveParking: (input: { plate: string; floor: string; spot: string; source: PlateInputSource }) => ParkingRecord;
  findLatestByPlate: (plate: string) => ParkingRecord | undefined;
  getHistoryByPlate: (plate: string) => ParkingRecord[];
  updateProfile: (profile: UserProfile) => void;
  sendChatQuery: (prompt: string) => void;
  summary: DashboardSummary;
};

const StoreContext = createContext<AppStore | null>(null);

const cleanPlate = (plate: string) => plate.trim().toUpperCase();

const randomId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

const formatHour = (iso: string) => {
  const hour = new Date(iso).getHours();
  return `${String(hour).padStart(2, "0")}:00`;
};

const toRankedList = (source: Record<string, number>) =>
  Object.entries(source)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(seededProfile);
  const [records, setRecords] = useState<ParkingRecord[]>(seededRecords);
  const [events, setEvents] = useState<ParkingEvent[]>(seededEvents);
  const [chat, setChat] = useState<ChatMessage[]>([
    {
      id: "seed-chat",
      role: "assistant",
      text: "Ask me where your car is. I can use your profile plate context.",
      createdAt: new Date().toISOString()
    }
  ]);

  const saveParking: AppStore["saveParking"] = ({ plate, floor, spot, source }) => {
    const record: ParkingRecord = {
      id: randomId(),
      plate: cleanPlate(plate),
      floor: floor.trim().toUpperCase(),
      spot: spot.trim().toUpperCase(),
      source,
      createdAt: new Date().toISOString()
    };
    const event: ParkingEvent = {
      id: randomId(),
      floor: record.floor,
      spot: record.spot,
      timestamp: record.createdAt,
      eventType: "parked"
    };
    setRecords((prev) => [record, ...prev]);
    setEvents((prev) => [event, ...prev]);
    return record;
  };

  const findLatestByPlate: AppStore["findLatestByPlate"] = (plate) => {
    const normalized = cleanPlate(plate);
    return records.find((record) => cleanPlate(record.plate) === normalized);
  };

  const getHistoryByPlate: AppStore["getHistoryByPlate"] = (plate) => {
    const normalized = cleanPlate(plate);
    return records.filter((record) => cleanPlate(record.plate) === normalized);
  };

  const updateProfile: AppStore["updateProfile"] = (value) => {
    setProfile({
      ...value,
      primaryPlate: cleanPlate(value.primaryPlate)
    });
  };

  const sendChatQuery: AppStore["sendChatQuery"] = (prompt) => {
    const userMessage: ChatMessage = {
      id: randomId(),
      role: "user",
      text: prompt.trim(),
      createdAt: new Date().toISOString()
    };
    const p = prompt.toLowerCase();
    const latest = findLatestByPlate(profile.primaryPlate);

    let assistantText =
      "I can help with parking location, latest save time, and your account primary plate.";
    if (p.includes("where") && p.includes("car")) {
      assistantText = latest
        ? `Your latest saved location for ${profile.primaryPlate} is floor ${latest.floor}, spot ${latest.spot}.`
        : `I have no saved parking location yet for ${profile.primaryPlate}. Save one first from Home.`;
    } else if (p.includes("when") && (p.includes("park") || p.includes("saved"))) {
      assistantText = latest
        ? `You last saved your parking location at ${new Date(latest.createdAt).toLocaleString()}.`
        : "No parking timestamp is available yet. Save a parking location first.";
    } else if (p.includes("plate")) {
      assistantText = `Your account primary plate is ${profile.primaryPlate}.`;
    }

    const assistantMessage: ChatMessage = {
      id: randomId(),
      role: "assistant",
      text: assistantText,
      createdAt: new Date().toISOString()
    };

    setChat((prev) => [...prev, userMessage, assistantMessage]);
  };

  const summary = useMemo(() => {
    const spotCounter: Record<string, number> = {};
    const hourCounter: Record<string, number> = {};

    for (const event of events) {
      const spotLabel = `${event.floor} / ${event.spot}`;
      spotCounter[spotLabel] = (spotCounter[spotLabel] ?? 0) + 1;
      const hour = formatHour(event.timestamp);
      hourCounter[hour] = (hourCounter[hour] ?? 0) + 1;
    }

    return {
      totalActivity: events.length,
      busiestSpots: toRankedList(spotCounter),
      busiestHours: toRankedList(hourCounter)
    };
  }, [events]);

  return (
    <StoreContext.Provider
      value={{
        profile,
        records,
        events,
        chat,
        saveParking,
        findLatestByPlate,
        getHistoryByPlate,
        updateProfile,
        sendChatQuery,
        summary
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
