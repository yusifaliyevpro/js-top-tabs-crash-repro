import expoNavigationBar from "expo-navigation-bar/plugin";
import expoRouter from "expo-router/plugin";
import expoSplashScreen from "expo-splash-screen/plugin";
import type { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "js-top-tabs-crash-repro",
  slug: "js-top-tabs-crash-repro",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  scheme: "jstoptabscrashrepro",
  userInterfaceStyle: "dark",
  ios: {
    icon: "./assets/expo.icon",
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    package: "com.yusifaliyevpro.jstoptabscrashrepro",
  },
  web: {
    output: "static",
    favicon: "./assets/images/favicon.png",
  },
  plugins: [
    expoRouter(),
    expoNavigationBar({
      enforceContrast: false,
    }),
    expoSplashScreen({
      backgroundColor: "#208AEF",
      android: {
        image: "./assets/images/splash-icon.png",
        imageWidth: 76,
      },
    }),
    "@react-native-vector-icons/ionicons",
    "@react-native-vector-icons/material-design-icons",
    "@react-native-vector-icons/lucide",
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
});
