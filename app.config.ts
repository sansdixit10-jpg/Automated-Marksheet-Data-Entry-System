import { ExpoConfig } from "expo/config";

export default (): ExpoConfig => ({
  name: "Automark",
  slug: "automark",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  userInterfaceStyle: "light",
  newArchEnabled: true,
  splash: {
    image: "./assets/images/splash.png",
    resizeMode: "contain",
    backgroundColor: "#9ae7af",
  },
  ios: {
    supportsTablet: true,
  },
  android: {
    package: "com.syllo.app",
    adaptiveIcon: {
      foregroundImage: "./assets/images/adaptive-icon/foreground.png",
      backgroundColor: "#9ae7af",
    },
    edgeToEdgeEnabled: true,
  },
  web: {
    favicon: "./assets/favicon.png",
  },
  owner: "sunaai",
  plugins: [
    "expo-router",
    "expo-font",
    [
      "@sentry/react-native/expo",
      {
        organization: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        url: "https://sentry.io",
        authToken: process.env.SENTRY_AUTH_TOKEN,
      },
    ],
  ],
  extra: {
    eas: {
      projectId: "0ea2b62c-4742-4eb0-a833-f40c9dcc9afd",
    },
    OPEN_ROUTER: process.env.EXPO_PUBLIC_OPEN_ROUTER, 
  },
});
