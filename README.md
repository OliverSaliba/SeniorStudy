# Parking Assistant Prototype (React Native, No DB)

Prototype implementation of your CSC490 proposal:
- AI-Based Parking Location Assistance System
- React Native (Expo)
- No backend/database for now (local in-memory state only)

## Implemented Modules

- Home Screen
- Plate Input (camera-simulated + manual fallback)
- Parking Details Save
- Find Vehicle
- Result Screen (latest record)
- Dashboard (busiest spots + busiest hours)
- Profile (mandatory primary plate)
- Chatbot (profile-context responses)
- History (recent records)

## Tech

- Expo + React Native + TypeScript
- React Navigation (stack + tabs)
- Local store (Context + mocked analytics)

## Run

1. Install dependencies:

```bash
npm install
```

2. Start Expo:

```bash
npm run start
```

3. Open on Android/iOS emulator or Expo Go.

## Notes

- Data resets when app reloads (by design, no database yet).
- API/LPR services are simulated in UI flow.
- The structure is ready for later backend integration (`save`, `latest`, `analytics`, `chatbot` endpoints).
