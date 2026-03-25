# CSC 490 - Senior Study Proposal

**Course:** CSC 490 - Senior Study  
**Project Title:** AI-Based Parking Location Assistance System for Multi-Floor Shopping Malls  
**Student Name & ID:** Oliver Saliba - 20221411  
**Student Name & ID:** Chris Obeid - *(insert ID)*  
**Advisor:** Hoda Maalouf  

---

## 1. Title

**AI-Based Parking Location Assistance System for Multi-Floor Shopping Malls**

---

## 2. Problem Statement

Large shopping malls often have multi-floor parking structures where drivers forget the exact floor and spot of their parked vehicles. This leads to wasted time, user frustration, and unnecessary vehicle movement inside parking facilities.

---

## 3. Problem Description

Current mall parking systems maximize vehicle capacity but provide limited support for users after parking. This project proposes a proof-of-concept mobile solution that helps users retrieve their parking location using license plate recognition (LPR).

The system records the latest parking location linked to a recognized (or manually entered) license plate, including floor number, parking spot, and timestamp. Users can later search for their plate and retrieve the most recent saved location through a React Native mobile application.

In addition, the system tracks parking usage statistics to identify which parking spots are busiest and which times of day are busiest. These analytics are displayed on an in-app dashboard for monitoring. Each user account must store a primary license plate, and the AI chatbot is granted controlled access to this account-linked plate data to provide contextual assistance.

The project is for academic demonstration and will not be deployed in a live parking facility.

---

## 4. Project Goals, Objectives, and Deliverables

### 4.1 Goals
- Build a mobile prototype using React Native.
- Develop and integrate a basic LPR workflow.
- Associate plate data with floor/spot records.
- Track parking demand trends (busiest spots and busiest time windows).
- Provide a dashboard for monitoring parking statistics.
- Require account-level license plate registration and chatbot integration.
- Demonstrate full end-to-end system functionality.

### 4.2 Objectives
- Implement core mobile screens for save and retrieval.
- Develop backend APIs and data storage.
- Build a basic LPR module using synthetic/anonymized data.
- Implement analytics pipelines for spot and time-of-day usage metrics.
- Link each user profile with a required primary license plate.
- Enable AI chatbot access to account-linked plate context.
- Validate usability and technical integration.

### 4.3 Deliverables
- Functional React Native prototype.
- Backend service and database.
- Basic LPR prototype module.
- Analytics dashboard for busiest spots and peak times.
- Account/profile module with mandatory license plate field.
- Chatbot integration with controlled access to user plate context.
- Technical documentation and final presentation.

---

## 5. Success Factors and Expected Benefits

### 5.1 Success Factors
- Accurate retrieval of latest saved floor and spot by plate.
- Accurate identification of busiest spots and busiest time windows.
- Stable integration among app, backend, and LPR service.
- Reliable dashboard updates from tracked parking events.
- Successful chatbot responses using account-linked license plate context.
- Usable and clear mobile workflow.
- Successful final demo of key use cases.

### 5.2 Benefits
- **For users:** reduced search time and stress in parking facilities.
- **For students:** practical skills in React Native, backend development, and AI integration.
- **For academics:** demonstrable applied AI prototype in a real-world scenario.

---

## 6. Project Timeline (3 Months)

### Month 1 - Analysis and Design
- Requirements gathering and use-case definition.
- Architecture and technology selection.
- UI flow planning and environment setup.

### Month 2 - Development
- React Native mobile app implementation.
- Backend API and database development.
- LPR module prototype and integration.

### Month 3 - Testing and Finalization
- Functional/integration testing and fixes.
- Usability refinement and documentation.
- Final presentation and demo preparation.

---

## 7. Limitations and Restrictions

- Only simulated/anonymized plate data will be used (privacy/ethics).
- LPR accuracy is limited by prototype dataset and timeframe.
- No deployment in a live mall environment.

---

## 8. Required Resources

- React Native tools (Node.js, Expo/CLI, Android Studio/Xcode as needed).
- Backend tools (Node.js/Express).
- Database tools (SQLite/PostgreSQL/Firebase).
- AI/computer vision tools (Python, OpenCV, OCR/ML libraries).
- Synthetic/anonymized plate datasets.
- Development hardware and advisor supervision.

---

## 9. Proposed Technical Stack

- **Frontend:** React Native  
- **Backend:** Node.js + Express  
- **Database:** SQLite/PostgreSQL/Firebase  
- **LPR Service:** Python + OpenCV + OCR/ML pipeline  
- **Analytics Layer:** Aggregation jobs/queries for occupancy trends by spot and time window  
- **AI Assistant Layer:** Chatbot service with scoped access to authenticated user profile data  
- **Communication:** REST APIs (JSON + image upload)  
- **Testing:** Unit, integration, and scenario-based testing  

---

## 10. System Architecture

**Flow:** React Native App -> Backend API -> Database, LPR Service, Analytics Layer, and AI Chatbot Service

The mobile app communicates with backend APIs to save and retrieve parking records. If image-based plate input is used, backend sends the image to the LPR service, receives recognized text, and stores the linked parking data. Parking events are aggregated to compute busiest spots and peak time windows, then surfaced in the dashboard. User accounts store required primary plate information, and the chatbot uses authenticated context to access this data when answering user parking questions.

---

## 11. Mobile Application Modules (React Native)

1. **Home Screen** - Save Location / Find My Car  
2. **Plate Input Screen** - Camera capture + manual fallback  
3. **Parking Details Screen** - Floor and spot input  
4. **Find Vehicle Screen** - Plate lookup  
5. **Result Screen** - Latest floor/spot/timestamp display  
6. **Dashboard Screen** - Busiest spots and busiest times analytics  
7. **Account/Profile Screen** - Required primary license plate management  
8. **Chatbot Screen** - Contextual assistant with account-linked plate access  
9. **History Screen (Optional)** - Recent records for demo  

---

## 12. Backend API Design

- `POST /api/lpr/recognize` - recognize plate from image  
- `POST /api/parking/save` - save plate + floor + spot + timestamp  
- `GET /api/parking/latest/:plate` - fetch latest record  
- `GET /api/parking/history/:plate` *(optional)*  
- `GET /api/analytics/busiest-spots` - list most frequently occupied spots  
- `GET /api/analytics/busiest-times` - list peak occupancy periods by time-of-day  
- `GET /api/dashboard/summary` - combined analytics for dashboard cards/charts  
- `POST /api/users/profile` - create/update user profile with required primary plate  
- `GET /api/users/profile` - fetch authenticated user profile and primary plate  
- `POST /api/chatbot/query` - chatbot endpoint with authenticated context injection  
- `GET /api/health` - service status  

---

## 13. Database Design

### `parking_records`
- `id` (PK)
- `plate_hash` (indexed)
- `plate_masked` (display-safe)
- `floor`
- `spot`
- `created_at`

### `users`
- `id` (PK)
- `full_name`
- `email` (unique)
- `password_hash` (or auth provider id)
- `primary_plate_hash` (required)
- `primary_plate_masked`
- `created_at`
- `updated_at`

### `parking_events`
- `id` (PK)
- `spot_id`
- `floor`
- `plate_hash`
- `event_type` (parked, retrieved)
- `event_timestamp`

### `lpr_logs` *(optional)*
- `id`
- `plate_hash`
- `confidence`
- `source`
- `created_at`

---

## 14. End-to-End Data Flow

1. User registers/signs in and sets a required primary license plate in profile.  
2. User captures plate image or enters plate manually.  
3. If image is used, app calls recognition endpoint.  
4. LPR service returns plate text/confidence.  
5. User enters floor and spot.  
6. App sends save request to backend.  
7. Backend stores parking record and emits tracking event.  
8. Analytics layer aggregates events to compute busiest spots and peak time windows.  
9. Dashboard reads aggregated stats and displays trends.  
10. User searches by plate later and backend returns latest location.  
11. User asks chatbot a question; chatbot reads authenticated account context (including saved plate) and responds.

---

## 15. Error Handling and Reliability

- Low-confidence LPR -> request retake or manual entry.  
- Missing record -> clear no-record message.  
- Invalid inputs -> validation on client and server.  
- Network failures -> retry + user feedback.  
- Optional duplicate-save control for rapid submissions.
- Primary plate is mandatory at account setup; block core flows until present.
- Enforce access control so chatbot only reads plate data for authenticated user context.
- Protect privacy by storing hashed plate identifiers and masked plate display values.

---

## 16. Testing and Validation Plan

### 16.1 Unit Tests
- Plate validation and formatting logic.
- API utility behavior.

### 16.2 Integration Tests
- Save/retrieve workflows with test database.
- Backend-LPR communication.

### 16.3 Scenario Tests
- Normal successful flow.
- Recognition failure with manual fallback.
- Unknown plate search.
- Dashboard displays busiest spots and busiest times from tracked events.
- Chatbot answers using account-linked plate context for authenticated user.

### 16.4 Evaluation Metrics
- Retrieval correctness.
- LPR confidence trends.
- Accuracy of busiest spot ranking.
- Accuracy of busiest time-of-day aggregation.
- Basic usability (completion rate/time).

---

## 17. Detailed Feature Implementation Plan

### 17.1 Core Parking Save and Retrieval
**Implementation approach**
- Build React Native forms for plate input, floor, and spot.
- Add camera capture using Expo Camera (or React Native camera package), then fallback to manual plate entry.
- On save, call backend `POST /api/parking/save`.
- On retrieve, call backend `GET /api/parking/latest/:plate`.

**Backend logic**
- Validate input schema (`plate`, `floor`, `spot`, timestamp).
- Hash incoming plate for storage, keep masked value for display.
- Use "latest record wins" retrieval by ordering `created_at DESC`.

**Definition of done**
- User saves location in under 3 taps after plate detection.
- Retrieval returns correct latest floor/spot for test plates.

### 17.2 Busiest Spots Analytics
**Implementation approach**
- Record every parking action into `parking_events`.
- Compute top spots using grouped count query by `spot_id`.
- Expose `GET /api/analytics/busiest-spots`.

**Example aggregation**
- Group events by `spot_id`, count events, sort descending, return top N spots.
- Optional filters: by floor and date range.

**Definition of done**
- Dashboard card and chart show ranked top occupied spots.
- Rankings update after new parking events are saved.

### 17.3 Busiest Time-of-Day Analytics
**Implementation approach**
- Bucket event timestamps into time windows (e.g., hourly).
- Run aggregation query by hour/day-part (morning, afternoon, evening).
- Expose `GET /api/analytics/busiest-times`.

**Example aggregation**
- Convert timestamp to hour bucket -> count events per bucket -> sort descending.
- Return both chart-friendly series and "peak window" summary.

**Definition of done**
- Dashboard shows peak hours and trend line/bar chart.
- Peak window matches expected synthetic test data.

### 17.4 Dashboard Monitoring
**Implementation approach**
- Create `DashboardScreen` with 3 panels:
  1) top spots, 2) top hours, 3) total parking activity.
- Fetch combined payload from `GET /api/dashboard/summary`.
- Add auto-refresh every 30-60 seconds (prototype) and manual refresh.

**UI behavior**
- Loading skeletons while data fetches.
- Empty states for no records.
- Last-updated timestamp for transparency.

**Definition of done**
- Dashboard renders without crashes for empty and populated datasets.
- Users can interpret busiest spots/times without technical knowledge.

### 17.5 Mandatory Plate in User Account
**Implementation approach**
- Add onboarding/account step requiring primary plate before app home access.
- Save to `users.primary_plate_hash` and `users.primary_plate_masked`.
- Enforce server-side rule: profile cannot be "active" without plate.

**Security and privacy**
- Hash raw plate value before storage.
- Show only masked plate in UI.
- Require authentication token for profile endpoints.

**Definition of done**
- New users cannot continue unless primary plate is set.
- Returning users can edit plate with re-validation.

### 17.6 AI Chatbot with Account Plate Context
**Implementation approach**
- Create `POST /api/chatbot/query` endpoint.
- Backend injects authenticated user's `primary_plate_masked` and latest parking record into prompt context.
- Chatbot responds to intents: "Where is my car?", "When did I park?", "Show my latest spot."

**Access control**
- Chatbot never receives raw unhashed plate from database.
- Endpoint requires valid session/JWT and only accesses caller's profile.
- Log chatbot requests with anonymized identifiers for auditing.

**Definition of done**
- Chatbot correctly answers account-context parking questions.
- Cross-user data leakage tests all pass.

---

## 18. Clear Roadmap from Goals to App Execution

### Goal 1: Build React Native prototype
**Course of action**
1. Create navigation skeleton (`Auth`, `Home`, `Parking`, `Dashboard`, `Profile`, `Chatbot`).
2. Build reusable UI components (input field, card, chart wrapper, status banner).
3. Connect screens to API service layer.

**Checkpoint**
- All screens navigate correctly with mocked data.

### Goal 2: Integrate LPR workflow
**Course of action**
1. Add camera capture and image upload flow.
2. Implement `POST /api/lpr/recognize` call.
3. Add confidence threshold and manual override UX.

**Checkpoint**
- Plate is auto-filled for valid detections; fallback works when confidence is low.

### Goal 3: Link plates to floor/spot records
**Course of action**
1. Implement `parking_records` write/read APIs.
2. Add server validation and plate hashing.
3. Add retrieval flow using latest timestamp.

**Checkpoint**
- Save and retrieve tests pass with deterministic sample dataset.

### Goal 4: Track busiest spots and times
**Course of action**
1. Emit event rows to `parking_events` on save/retrieve actions.
2. Build aggregation queries/jobs.
3. Expose analytics endpoints and normalize response format for charts.

**Checkpoint**
- Analytics endpoints return stable ranked results across repeated runs.

### Goal 5: Show statistics on dashboard
**Course of action**
1. Implement summary API composition endpoint.
2. Build dashboard cards and chart components.
3. Add refresh strategy, loading state, and empty state.

**Checkpoint**
- Dashboard updates with new events and remains responsive.

### Goal 6: Require account plate + chatbot access
**Course of action**
1. Enforce required primary plate in onboarding/profile.
2. Add authenticated context injection for chatbot endpoint.
3. Add authorization tests to ensure per-user isolation.

**Checkpoint**
- User cannot complete flow without plate; chatbot uses correct account context only.

### Goal 7: Deliver tested end-to-end prototype
**Course of action**
1. Run unit + integration + scenario tests.
2. Execute demo script for all required scenarios.
3. Prepare final report with screenshots and results table.

**Checkpoint**
- Full demo runs without manual database edits or code changes.

---

## 19. Final Demonstration Plan

- **Scenario A:** Capture plate -> save -> retrieve.  
- **Scenario B:** LPR fails -> manual entry -> retrieve.  
- **Scenario C:** Search unknown plate -> graceful handling.  
- **Scenario D:** Show dashboard (busiest spots and busiest times).  
- **Scenario E:** Chatbot uses account plate context to assist user.  
- **Scenario F (optional):** Show record history and health check.

---

## 20. Conclusion

This React Native prototype addresses a common parking challenge by linking license plate recognition with parking location retrieval. It also adds analytics intelligence through busiest-spot and busiest-time tracking, visualized in a dashboard for monitoring. With mandatory account-linked license plates and contextual chatbot access, the system demonstrates complete integration across mobile UI, backend logic, analytics, and AI components, providing strong academic and practical value.

---

## 21. Approval and Signatures

**Student 1 (Name & ID):** Oliver Saliba - 20221411  
**Signature:** ___________________________  
**Date:** ___________________

**Student 2 (Name & ID):** Chris Obeid - ___________________  
**Signature:** ___________________________  
**Date:** ___________________

**Advisor:** Dr. Hoda Maalouf  
**Signature:** ___________________________  
**Date:** ___________________

**Department Approval (if required):** ___________________________  
**Date:** ___________________

