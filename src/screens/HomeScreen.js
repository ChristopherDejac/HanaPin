import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import { colors, spacing, radii } from "../constants/theme";
import ResortCard from "../components/ResortCard";

const categories = [
  { label: "Beach", emoji: "🏖" },
  { label: "Nature", emoji: "🏕" },
  { label: "Pool", emoji: "🏊" },
  { label: "Family", emoji: "👨‍👩‍👧" },
  { label: "Luxury", emoji: "💎" },
];

const featuredResorts = [{}, {}, {}];

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning, Christopher</Text>
            <Text style={styles.question}>Where would you like to stay?</Text>
          </View>
          <TouchableOpacity style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search resorts..."
            placeholderTextColor={colors.textMuted}
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesRow}
          contentContainerStyle={{ gap: spacing.sm }}
        >
          {categories.map((cat, i) => (
            <TouchableOpacity
              key={cat.label}
              style={[
                styles.categoryChip,
                activeCategory === i && styles.categoryChipActive,
              ]}
              onPress={() => setActiveCategory(i)}
            >
              <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              <Text
                style={[
                  styles.categoryLabel,
                  activeCategory === i && styles.categoryLabelActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Resorts</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.sm }}
        >
          {featuredResorts.map((_, i) => (
            <View key={i} style={styles.featuredCard}>
              <ResortCard
                resort={{}}
                onPress={() => {}}
              />
            </View>
          ))}
        </ScrollView>

        {/* Popular Near You */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Near You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={{ gap: spacing.md }}>
          {[1, 2].map((_, i) => (
            <ResortCard key={i} variant="wide" onPress={() => {}} />
          ))}
        </View>

        {/* Special Offers */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Special Offers</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.offerCard}>
          <Text style={styles.offerBadge}>20% OFF</Text>
          <Text style={styles.offerTitle}>Summer Escape</Text>
          <Text style={styles.offerDesc}>Book 3+ nights and get 20% off on select resorts.</Text>
          <TouchableOpacity style={styles.offerBtn}>
            <Text style={styles.offerBtnText}>View Deals →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: 80,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontSize: 14,
    color: colors.subtitle,
  },
  question: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
    marginTop: 2,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 20 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    height: 48,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    gap: spacing.sm,
  },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, fontSize: 15, color: colors.text },
  categoriesRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryEmoji: { fontSize: 16 },
  categoryLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.subtitle,
  },
  categoryLabelActive: { color: colors.white },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.accent,
  },
  featuredCard: {
    width: 260,
    marginLeft: 0,
  },
  offerCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radii.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  offerBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.accent,
    color: colors.white,
    fontSize: 11,
    fontWeight: "800",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  offerTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 20,
    fontWeight: "700",
    color: colors.white,
  },
  offerDesc: {
    fontSize: 13,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 18,
  },
  offerBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: radii.sm,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  offerBtnText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 13,
  },
});
