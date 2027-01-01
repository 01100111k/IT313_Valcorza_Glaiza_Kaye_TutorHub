export type RootStackParamList = {
  AppTabs: undefined;

  SessionDetails: {
    sessionId: number;
  };

  BookSession: {
    sessionId: number;
  };
};

export type AppTabParamList = {
  Sessions: undefined;
  'My Bookings': undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};