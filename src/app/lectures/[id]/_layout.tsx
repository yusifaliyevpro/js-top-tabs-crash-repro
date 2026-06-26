import { Ionicons } from "@react-native-vector-icons/ionicons/static";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons/static";
import { useLocalSearchParams, withLayoutContext } from "expo-router";
import { createMaterialTopTabNavigator } from "expo-router/js-top-tabs";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { Navigator } = createMaterialTopTabNavigator();
const TopTabs = withLayoutContext(Navigator);

export default function LectureDetailLayout() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <TopTabs
        screenOptions={{
          tabBarScrollEnabled: true,
          tabBarActiveTintColor: "#2563eb",
          tabBarInactiveTintColor: "#64748b",
          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: "700",
            textTransform: "none",
            marginLeft: 6,
            marginTop: 4,
          },
          tabBarStyle: {
            backgroundColor: "#1e293b",
            paddingTop: insets.top,
            elevation: 0,
            shadowOpacity: 0,
            shadowColor: "transparent",
            borderBottomWidth: 1,
            borderBottomColor: "#334155",
            marginBottom: 6,
            height: 66 + insets.top,
          },
          tabBarContentContainerStyle: {
            paddingHorizontal: 12,
          },
          tabBarIndicatorStyle: {
            backgroundColor: "#2563eb",
            height: 3,
            borderRadius: 0,
          },
          tabBarItemStyle: {
            width: "auto",
            minWidth: 100,
          },
          tabBarPressColor: "transparent",
          tabBarPressOpacity: 1,
        }}
      >
        <TopTabs.Screen
          name="about"
          initialParams={{ id }}
          options={{
            title: "About",
            tabBarIcon: ({ color }: { color: string }) => (
              <Ionicons name="information-circle" size={22} color={color} />
            ),
            lazy: true,
          }}
        />
        <TopTabs.Screen
          name="materials"
          initialParams={{ id }}
          options={{
            title: "Materials",
            tabBarIcon: ({ color }: { color: string }) => <Ionicons name="folder" size={22} color={color} />,
            lazy: true,
          }}
        />
        <TopTabs.Screen
          name="grades"
          initialParams={{ id }}
          options={{
            title: "Grades",
            tabBarIcon: ({ color }: { color: string }) => <Ionicons name="stats-chart" size={22} color={color} />,
            lazy: true,
          }}
        />
        <TopTabs.Screen
          name="attendance"
          initialParams={{ id }}
          options={{
            title: "Attendance",
            tabBarIcon: ({ color }: { color: string }) => (
              <MaterialDesignIcons name="account-check" size={22} color={color} />
            ),
            lazy: true,
          }}
        />
        <TopTabs.Screen
          name="progress"
          initialParams={{ id }}
          options={{
            title: "Progress",
            tabBarIcon: ({ color }: { color: string }) => <Ionicons name="trending-up" size={22} color={color} />,
            lazy: true,
          }}
        />
        <TopTabs.Screen
          name="exam"
          initialParams={{ id }}
          options={{
            title: "Exam",
            tabBarIcon: ({ color }: { color: string }) => <Ionicons name="document-text" size={22} color={color} />,
            lazy: true,
          }}
        />
      </TopTabs>
    </View>
  );
}
