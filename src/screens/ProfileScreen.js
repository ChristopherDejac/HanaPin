import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { colors, spacing, radii } from "../constants/theme";

export default function ProfileScreen({ navigation }) {
  const menuItems = [
    { icon: "📋", label: "My Bookings" },
    { icon: "❤️", label: "Favorites" },
    { icon: "⚙️", label: "Settings" },
    { icon: "❓", label: "Help & Support" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>Christopher</Text>
        <Text style={styles.email}>christopher@email.com</Text>
      </View>

      <View style={styles.body}>
        {menuItems.map((item, i) => (
          <TouchableOpacity key={i} style={styles.menuItem}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace("Login")}
        >
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    alignItems: "center",
    paddingTop: 80,
    paddingBottom: spacing.xl,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    gap: spacing.sm,
  },
  avatar: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  avatarText: { fontSize: 32 },
  name: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 22, fontWeight: "700", color: colors.white,
  },
  email: { fontSize: 14, color: "rgba(255,255,255,0.8)" },
  body: { padding: spacing.lg, gap: spacing.sm, marginTop: spacing.lg },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: colors.white, borderRadius: radii.md, padding: spacing.md, gap: spacing.md,
    elevation: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4,
  },
  menuIcon: { fontSize: 20 },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: "500", color: colors.text },
  chevron: { fontSize: 22, color: colors.textMuted },
  logoutBtn: {
    marginTop: spacing.lg, alignItems: "center",
    backgroundColor: colors.white, borderRadius: radii.md, padding: spacing.md,
  },
  logoutText: { fontSize: 15, fontWeight: "600", color: colors.danger },
});
