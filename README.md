
# TutorHub — Campus Peer Tutoring App

**Developer:** Glaiza Kaye T. Valcorza  
**Course:** IT313 — Mobile Programming

## Overview

TutorHub is a mobile application that allows students to discover, book, and manage campus peer tutoring sessions.

## Features

- User registration, login, and logout
- Browse available tutoring sessions
- Search sessions by subject or tutor
- Filter sessions by category
- Book and cancel tutoring sessions
- Automatic booking badges
- Booking form validation
- Schedule conflict detection
- GPS-based check-in within 200 meters
- Local notification reminders
- Profile photo selection and camera capture
- Persistent search filters and profile photos
- Bookings grouped by weekday
- Loading, error, and retry states

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and native device features |
| TypeScript | Type-safe programming |
| React Navigation | Stack and bottom tab navigation |
| Supabase | Database and user authentication |
| TanStack Query | Server data and booking mutations |
| Zustand | Client-side state management |
| AsyncStorage | Local data persistence |
| Expo Image Picker | Profile photo selection and capture |
| Expo Location | Location-based attendance check-in |
| Expo Notifications | Local session reminders |
| Jest | Automated testing |
| React Native Testing Library | Component and screen testing |
| EAS Build | Android APK generation |

## Project Structure

```text
src/
├── components/
├── context/
├── hooks/
├── navigation/
├── screens/
├── services/
├── store/
├── types/
└── utils/

__tests__/
assets/
supabase/
```

## Navigation

The root navigator automatically determines which
screens to display based on the authentication session.

- Splash Screen
- Authentication Stack
  - Login
  - Register
- Application Stack
  - Sessions
  - My Bookings
  - Profile
  - Session Details
  - Book Session (Modal)

Session Details and Book Session receive a numeric
sessionId through typed route parameters.

## State Management

- AuthContext manages the authentication session.
- Zustand manages search filters and profile photos.
- TanStack Query manages sessions and bookings
  retrieved from Supabase.
- AsyncStorage persists filters, profile photo URIs,
  and authentication sessions locally.

## Database

The application uses two Supabase tables:

- sessions
- bookings

Supabase Auth manages student accounts.

Row Level Security ensures that authenticated
students can only access their own bookings.

## Schedule Conflict Detection

Two tutoring sessions conflict when they occur on
the same day and their scheduled times overlap.

Sessions with touching start and end times are
not considered conflicting.

The application displays a conflict warning and
allows students to continue using Book Anyway.

## Additional Enhancement

My Bookings uses SectionList to organize booked
sessions by weekday, from Monday to Saturday.

Sessions within each day are sorted according to
their starting time, making schedules easier to
review and manage.

## Installation

Clone the repository and install the dependencies:

```bash
npm install
```

Create a Supabase project and run the SQL in:

```text
supabase/schema.sql
```

Create a .env file using .env.example as a template.

```dotenv
EXPO_PUBLIC_SUPABASE_URL=your_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Start the application:

```bash
npx expo start
```

## Demo Account

Register a test account through the application
or create one through Supabase Authentication.

Demo credentials can be provided privately for
evaluation. Passwords are not stored in this
public repository.

## Testing

Run the automated tests:

```bash
npm test
```

Run the TypeScript check:

```bash
npx tsc --noEmit
```

The project includes 13 automated tests covering:

- Session filtering
- Schedule conflict detection
- Distance calculation
- SessionCard rendering and interaction
- SessionsScreen loading and error handling

## Debugging Experience

### Reproduce

An import error appeared in useBookings.ts while
trying to import the bookings service.

### Locate

The service filename contained an extra period:
bookings.Api.ts.

### Explain

The filename did not match the import path.
VS Code also retained an outdated diagnostic
after the file was renamed.

### Fix

The file was renamed to bookingsApi.ts, and the
TypeScript server was restarted. The project was
checked using the TypeScript compiler.

## Screenshots

Actual application screenshots are pending device
verification.

## Android APK

- Application name: TutorHub
- Version: 1.0.0
- Package: com.valcorza.tutorhub
- Build profile: Preview

[Android APK Preview Build](https://expo.dev/accounts/aerh/projects/valcorza-tutorhub/builds/22f42516-1d72-4daa-99d4-0b68d933c21d?fbclid=IwY2xjawWkNhVleHRuA2FlbQIxMQBwZG9mA3NydGMGYXBwX2lkATAAAR_iehWluZXhGdxFcOg4idi7kMG0EDLHiszivpjectvkSl8p6knnSC_SWGHKRw_aem_Mn3u1vNgfmncm1dG73-Q0A)

The cloud build has been completed. Installation
and on-device verification are pending.

## Conclusion

TutorHub demonstrates mobile application development
using React Native, Expo, Supabase, state management,
native device features, automated testing, and
Android application deployment.
