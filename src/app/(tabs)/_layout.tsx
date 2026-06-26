import { Ionicons } from "@react-native-vector-icons/ionicons/static";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons/static";
import { Tabs } from "expo-router";
import { PlatformPressable } from "expo-router/react-navigation";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: "#94a3b8",
        headerShadowVisible: false,
        headerShown: false,
        tabBarButton: (props) => <PlatformPressable pressColor={"transparent"} {...props} />,
        tabBarStyle: {
          backgroundColor: "#1e293b",
          borderTopColor: "#334155",
          paddingBottom: insets.bottom,
          paddingTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="news"
        options={{
          title: "News",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "newspaper" : "newspaper-outline"} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="attendance"
        options={{
          title: "Attendance",
          tabBarIcon: ({ color, focused }) => (
            <MaterialDesignIcons name={focused ? "account-check" : "account-check-outline"} color={color} size={28} />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "calendar" : "calendar-outline"} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="transcript"
        options={{
          title: "Transcript",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "document-attach" : "document-attach-outline"} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="lectures"
        options={{
          title: "Lectures",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "book" : "book-outline"} color={color} size={24} />
          ),
        }}
      />
    </Tabs>
  );
}
