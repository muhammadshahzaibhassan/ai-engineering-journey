# Product Requirements Document (PRD) — Simple Habit Tracker App

## 1. Overview

**Simple Habit Tracker App** is a lightweight mobile/web application that helps users build and maintain daily habits by tracking whether they completed them each day.

The app focuses on simplicity: add a habit, check it off on a given day, and view history. It does not include streaks, gamification, social features, or complex analytics in the initial version.

## 2. Goals

- Let users define named habits (e.g., "Morning run", "Read a book").
- Let users record whether a habit was done on a given day (a simple yes/no check).
- Show a per-habit calendar view so users can see at a glance which days they kept a habit.
- Persist data locally so the app works offline and data survives restarts.

## 3. Non-Goals

- No streaks, points, or achievements.
- No reminders/notifications (can be added later).
- No social sharing or team features.
- No habit editing beyond adding and marking done/not-done.

## 4. Target Audience

Single users (typical habit trackers) who want a minimal tool, likely tech-savvy enough to install from an app store or open a web page.

## 5. Functional Requirements

### 5.1 Habit Management
- FR-1: User can add a habit by entering a name.
- FR-2: User can delete a habit.
- FR-3: Habit names must be non-empty and unique-ish (no enforced uniqueness requirement).

### 5.2 Daily Check-in
- FR-4: For each habit, the user can mark the day as done or not done (default: not done on a fresh day).
- FR-5: A check-in can only be set once per habit per day; changing it later replaces the previous day's state.

### 5.3 History View
- FR-6: Each habit shows a calendar/grid of days; done days are highlighted.
- FR-7: History shows at least the current month.

## 6. Non-Functional Requirements

- NFR-1: App must work offline (data stored on device/local storage).
- NFR-2: Data persists across app restarts.
- NFR-3: Simple UI; usable with one hand on a phone.

## 7. Out of Scope (Future Versions)

- Habit templates, reminders, streaks/heatmaps, reports/charts, multiple users/accounts, data sync across devices.

## 8. Success Criteria

- A user can add a habit, check it on several days, and see those days marked in the calendar on next launch.
- All data is stored locally without network access.

## 9. Open Questions

- Platform: web only, or native (iOS/Android) or both?
- Storage: local (browser localStorage / device file) is assumed.
- Should "not done" on a day be swipable/reset, or is a fresh day default enough?
