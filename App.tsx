import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer, Theme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React, { useMemo, useState } from "react";
import {
  Dimensions,
  PixelRatio,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StoreProvider, useStore } from "./src/store";
import { colors } from "./src/theme";

const device = Dimensions.get("window");
const baseline = { width: 393, height: 852, pixelRatio: 3 };
const widthRatio = device.width / baseline.width;
const heightRatio = device.height / baseline.height;
const densityRatio = PixelRatio.get() / baseline.pixelRatio;
const adaptiveRatio = Math.min(1.18, Math.max(0.88, widthRatio * 0.65 + heightRatio * 0.2 + densityRatio * 0.15));
const rs = (value: number) => Math.round(PixelRatio.roundToNearestPixel(value * adaptiveRatio));

type RootStackParamList = {
  MainTabs: undefined;
  PlateInput: undefined;
  ParkingDetails: { plate: string; source: "manual" | "camera-simulated" };
  FindVehicle: undefined;
  Result: { plate: string };
};

type TabParamList = {
  Home: undefined;
  Dashboard: undefined;
  Profile: undefined;
  Chatbot: undefined;
  History: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabParamList>();

function CtaButton({
  label,
  onPress,
  icon
}: {
  label: string;
  onPress: () => void;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.ctaButton, pressed && styles.ctaButtonPressed]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View style={styles.ctaIconWrap}>
        <Ionicons name={icon} size={rs(17)} color={colors.bg} />
      </View>
      <Text style={styles.ctaText}>{label}</Text>
      <Ionicons name="arrow-forward-outline" size={rs(16)} color={colors.bg} />
    </Pressable>
  );
}

function Card({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTitleRow}>
        <Text style={styles.cardTitle}>{title}</Text>
        <View style={styles.cardAccentDot} />
      </View>
      {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

function AppTextInput({
  value,
  onChangeText,
  placeholder,
  autoCapitalize = "characters"
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}) {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      autoCapitalize={autoCapitalize}
    />
  );
}

function HomeScreen({ navigation }: { navigation: any }) {
  const { profile } = useStore();

  return (
    <ScreenContainer title="Parking Assistant" subtitle="No database mode - local prototype state">
      <Card
        title="Quick Actions"
        subtitle="Main demo flow from your proposal: save, find, monitor, and assist."
      >
        <View style={styles.verticalGap} />
        <CtaButton
          label="Save Parking Location"
          onPress={() => navigation.navigate("PlateInput")}
          icon="car-sport-outline"
        />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Find My Car"
          onPress={() => navigation.navigate("FindVehicle")}
          icon="search-outline"
        />
      </Card>

      <Card
        title="Account Context"
        subtitle={`Primary plate: ${profile.primaryPlate || "Not set (required)"}`}
      >
        <Text style={styles.cardSubtitle}>
          Chatbot and quick retrieval flows use this value when no plate is manually entered.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

function PlateInputScreen({ navigation }: { navigation: any }) {
  const [plate, setPlate] = useState("");

  const simulateLpr = () => {
    const random = Math.floor(1000 + Math.random() * 8999);
    setPlate(`MALL-${random}`);
  };

  return (
    <ScreenContainer title="Plate Input" subtitle="Camera-simulated + manual fallback">
      <Card title="Recognize Plate (Prototype)">
        <CtaButton label="Simulate Camera Recognition" icon="camera-outline" onPress={simulateLpr} />
      </Card>

      <Card title="Manual Plate Entry">
        <AppTextInput value={plate} onChangeText={setPlate} placeholder="ABC-1234" />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Continue to Parking Details"
          icon="arrow-forward-outline"
          onPress={() => {
            if (!plate.trim()) {
              return;
            }
            const source = plate.startsWith("MALL-") ? "camera-simulated" : "manual";
            navigation.navigate("ParkingDetails", { plate, source });
          }}
        />
      </Card>
    </ScreenContainer>
  );
}

function ParkingDetailsScreen({ route, navigation }: { route: any; navigation: any }) {
  const { saveParking } = useStore();
  const [floor, setFloor] = useState("");
  const [spot, setSpot] = useState("");
  const plate: string = route.params.plate;
  const source = route.params.source;

  return (
    <ScreenContainer title="Parking Details" subtitle={`Plate: ${plate.toUpperCase()}`}>
      <Card title="Save Floor and Spot">
        <AppTextInput value={floor} onChangeText={setFloor} placeholder="B2 / P1 / G" />
        <View style={styles.verticalGap} />
        <AppTextInput value={spot} onChangeText={setSpot} placeholder="B2-041" />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Save Parking Record"
          icon="save-outline"
          onPress={() => {
            if (!floor.trim() || !spot.trim()) {
              return;
            }
            const record = saveParking({ plate, floor, spot, source });
            navigation.navigate("Result", { plate: record.plate });
          }}
        />
      </Card>
    </ScreenContainer>
  );
}

function FindVehicleScreen({ navigation }: { navigation: any }) {
  const { profile } = useStore();
  const [plate, setPlate] = useState(profile.primaryPlate);

  return (
    <ScreenContainer title="Find Vehicle" subtitle="Lookup latest record by plate">
      <Card title="Search">
        <AppTextInput value={plate} onChangeText={setPlate} placeholder="Enter plate" />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Find Latest Location"
          icon="locate-outline"
          onPress={() => {
            if (!plate.trim()) {
              return;
            }
            navigation.navigate("Result", { plate });
          }}
        />
      </Card>
    </ScreenContainer>
  );
}

function ResultScreen({ route }: { route: any }) {
  const { findLatestByPlate } = useStore();
  const plate: string = route.params.plate;
  const latest = findLatestByPlate(plate);

  return (
    <ScreenContainer title="Latest Parking Result" subtitle={`Plate query: ${plate.toUpperCase()}`}>
      {!latest ? (
        <Card title="No Record Found" subtitle="Try another plate or save a location first." />
      ) : (
        <Card title="Car Located">
          <Text style={styles.resultLine}>Floor: {latest.floor}</Text>
          <Text style={styles.resultLine}>Spot: {latest.spot}</Text>
          <Text style={styles.resultLine}>Saved At: {new Date(latest.createdAt).toLocaleString()}</Text>
          <Text style={styles.resultLine}>Source: {latest.source}</Text>
        </Card>
      )}
    </ScreenContainer>
  );
}

function DashboardScreen() {
  const { summary } = useStore();

  return (
    <ScreenContainer title="Dashboard" subtitle="Busiest spots and peak hours from local events">
      <Card title="Total Parking Activity">
        <Text style={styles.bigValue}>{summary.totalActivity}</Text>
      </Card>

      <Card title="Busiest Spots">
        {summary.busiestSpots.length === 0 ? (
          <Text style={styles.cardSubtitle}>No data yet.</Text>
        ) : (
          summary.busiestSpots.map((item) => (
            <Text key={item.label} style={styles.resultLine}>
              {item.label}: {item.count}
            </Text>
          ))
        )}
      </Card>

      <Card title="Busiest Time Windows">
        {summary.busiestHours.length === 0 ? (
          <Text style={styles.cardSubtitle}>No data yet.</Text>
        ) : (
          summary.busiestHours.map((item) => (
            <Text key={item.label} style={styles.resultLine}>
              {item.label}: {item.count}
            </Text>
          ))
        )}
      </Card>
    </ScreenContainer>
  );
}

function ProfileScreen() {
  const { profile, updateProfile } = useStore();
  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [plate, setPlate] = useState(profile.primaryPlate);
  const [message, setMessage] = useState("");

  return (
    <ScreenContainer title="Profile" subtitle="Primary plate is mandatory for core flow">
      <Card title="Account Profile">
        <AppTextInput
          value={fullName}
          onChangeText={setFullName}
          placeholder="Full name"
          autoCapitalize="words"
        />
        <View style={styles.verticalGap} />
        <AppTextInput value={email} onChangeText={setEmail} placeholder="Email" autoCapitalize="none" />
        <View style={styles.verticalGap} />
        <AppTextInput value={plate} onChangeText={setPlate} placeholder="Primary plate" />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Save Profile"
          icon="person-circle-outline"
          onPress={() => {
            if (!plate.trim()) {
              setMessage("Primary plate is required.");
              return;
            }
            updateProfile({ fullName, email, primaryPlate: plate });
            setMessage("Profile updated.");
          }}
        />
        {message ? <Text style={styles.cardSubtitle}>{message}</Text> : null}
      </Card>
    </ScreenContainer>
  );
}

function ChatbotScreen() {
  const { chat, sendChatQuery } = useStore();
  const [input, setInput] = useState("");

  return (
    <ScreenContainer title="Chatbot" subtitle="Contextual assistant with profile-linked plate">
      <Card title="Ask Assistant">
        <AppTextInput
          value={input}
          onChangeText={setInput}
          placeholder='Try: "Where is my car?"'
          autoCapitalize="sentences"
        />
        <View style={styles.verticalGap} />
        <CtaButton
          label="Send"
          icon="chatbubble-ellipses-outline"
          onPress={() => {
            if (!input.trim()) {
              return;
            }
            sendChatQuery(input);
            setInput("");
          }}
        />
      </Card>

      <Card title="Conversation">
        {chat.slice(-8).map((message) => (
          <View key={message.id} style={styles.chatRow}>
            <Text style={styles.chatRole}>{message.role === "assistant" ? "Assistant" : "You"}</Text>
            <Text style={styles.chatText}>{message.text}</Text>
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
}

function HistoryScreen() {
  const { records, profile } = useStore();
  const filtered = useMemo(
    () => records.filter((record) => record.plate === profile.primaryPlate).slice(0, 10),
    [records, profile.primaryPlate]
  );

  return (
    <ScreenContainer title="History" subtitle={`Recent records for ${profile.primaryPlate}`}>
      <Card title="Latest Saved Records">
        {filtered.length === 0 ? (
          <Text style={styles.cardSubtitle}>No history yet.</Text>
        ) : (
          filtered.map((record) => (
            <Text key={record.id} style={styles.resultLine}>
              {record.floor} / {record.spot} - {new Date(record.createdAt).toLocaleString()}
            </Text>
          ))
        )}
      </Card>
    </ScreenContainer>
  );
}

function ScreenContainer({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.backgroundOrbTop} />
      <View style={styles.backgroundOrbBottom} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroPanel}>
          <Text style={styles.pageTitle}>{title}</Text>
          {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: rs(11),
          fontWeight: "700",
          marginTop: rs(2)
        },
        tabBarStyle: {
          position: "absolute",
          left: rs(12),
          right: rs(12),
          bottom: rs(10),
          height: rs(72),
          borderRadius: rs(24),
          borderTopWidth: 1,
          backgroundColor: colors.bgElevated,
          borderTopColor: colors.border,
          borderColor: colors.border,
          paddingTop: rs(8),
          paddingBottom: rs(8)
        },
        tabBarItemStyle: {
          borderRadius: rs(16)
        },
        tabBarHideOnKeyboard: true
      }}
    >
      <Tabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="stats-chart-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="Chatbot"
        component={ChatbotScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="chatbubbles-outline" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="time-outline" color={color} size={size} />
        }}
      />
    </Tabs.Navigator>
  );
}

const navTheme: Theme = {
  dark: true,
  colors: {
    primary: colors.accent,
    background: colors.bg,
    card: colors.bgElevated,
    text: colors.text,
    border: colors.border,
    notification: colors.warning
  },
  fonts: {
    regular: { fontFamily: "System", fontWeight: "400" },
    medium: { fontFamily: "System", fontWeight: "500" },
    bold: { fontFamily: "System", fontWeight: "700" },
    heavy: { fontFamily: "System", fontWeight: "800" }
  }
};

export default function App() {
  return (
    <StoreProvider>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.bgElevated },
            headerTintColor: colors.text,
            headerTitleStyle: {
              fontWeight: "700",
              fontSize: rs(17)
            },
            contentStyle: { backgroundColor: colors.bg }
          }}
        >
          <Stack.Screen name="MainTabs" component={TabsNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="PlateInput" component={PlateInputScreen} options={{ title: "Plate Input" }} />
          <Stack.Screen
            name="ParkingDetails"
            component={ParkingDetailsScreen}
            options={{ title: "Parking Details" }}
          />
          <Stack.Screen name="FindVehicle" component={FindVehicleScreen} options={{ title: "Find Vehicle" }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ title: "Latest Result" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </StoreProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg
  },
  backgroundOrbTop: {
    position: "absolute",
    top: -rs(120),
    right: -rs(80),
    width: rs(280),
    height: rs(280),
    borderRadius: rs(180),
    backgroundColor: "rgba(122, 247, 227, 0.18)"
  },
  backgroundOrbBottom: {
    position: "absolute",
    bottom: -rs(120),
    left: -rs(80),
    width: rs(300),
    height: rs(300),
    borderRadius: rs(220),
    backgroundColor: "rgba(42, 217, 196, 0.14)"
  },
  container: {
    paddingHorizontal: rs(16),
    paddingTop: rs(8),
    paddingBottom: rs(118),
    gap: rs(12),
    width: "100%",
    maxWidth: rs(460),
    alignSelf: "center"
  },
  heroPanel: {
    backgroundColor: "rgba(16, 26, 50, 0.78)",
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: rs(24),
    paddingHorizontal: rs(18),
    paddingVertical: rs(16),
    marginBottom: rs(2)
  },
  pageTitle: {
    fontSize: rs(30),
    fontWeight: "700",
    color: colors.text,
    letterSpacing: 0.4
  },
  pageSubtitle: {
    color: colors.textMuted,
    fontSize: rs(14),
    marginTop: rs(6),
    lineHeight: rs(21)
  },
  card: {
    backgroundColor: "rgba(21, 36, 70, 0.92)",
    borderRadius: rs(18),
    borderWidth: 1,
    borderColor: colors.border,
    padding: rs(14),
    gap: rs(7),
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: rs(12),
    shadowOffset: { width: 0, height: rs(5) },
    elevation: 5
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  cardAccentDot: {
    width: rs(8),
    height: rs(8),
    borderRadius: rs(99),
    backgroundColor: colors.accent
  },
  cardTitle: {
    color: colors.text,
    fontSize: rs(17),
    fontWeight: "700",
    letterSpacing: 0.2
  },
  cardSubtitle: {
    color: colors.textMuted,
    fontSize: rs(13),
    lineHeight: rs(20)
  },
  ctaButton: {
    minHeight: rs(52),
    borderRadius: rs(14),
    backgroundColor: colors.accent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: rs(8),
    paddingHorizontal: rs(12)
  },
  ctaIconWrap: {
    width: rs(26),
    height: rs(26),
    borderRadius: rs(99),
    backgroundColor: "rgba(6, 11, 22, 0.18)",
    alignItems: "center",
    justifyContent: "center"
  },
  ctaButtonPressed: {
    backgroundColor: colors.accentStrong,
    transform: [{ scale: 0.985 }]
  },
  ctaText: {
    color: colors.bg,
    fontSize: rs(15),
    fontWeight: "700",
    flex: 1,
    textAlign: "center"
  },
  input: {
    minHeight: rs(50),
    borderRadius: rs(12),
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: rs(16),
    paddingHorizontal: rs(14),
    backgroundColor: "rgba(16, 26, 50, 0.95)"
  },
  verticalGap: {
    height: rs(8)
  },
  resultLine: {
    color: colors.text,
    fontSize: rs(14),
    lineHeight: rs(21)
  },
  bigValue: {
    color: colors.accent,
    fontSize: rs(40),
    fontWeight: "800",
    letterSpacing: 0.5
  },
  chatRow: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: rs(8)
  },
  chatRole: {
    color: colors.accent,
    fontSize: rs(12),
    fontWeight: "700"
  },
  chatText: {
    color: colors.text,
    fontSize: rs(14),
    lineHeight: rs(21)
  }
});
