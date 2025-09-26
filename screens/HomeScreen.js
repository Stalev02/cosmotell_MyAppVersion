import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

const zodiacSigns = {
  aries: "♈",
  libra: "♎", 
  capricorn: "♑"
};

const StarRating = ({ rating, color = "#FFD700" }) => {
  return (
    <View style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Text key={star} style={[styles.star, { color: star <= rating ? color : "#E0E0E0" }]}>
          ⭐
        </Text>
      ))}
    </View>
  );
};

const ZodiacSign = ({ sign, name, color }) => (
  <View style={styles.zodiacContainer}>
    <View style={[styles.zodiacCircle, { backgroundColor: color }]}>
      <Text style={styles.zodiacSymbol}>{zodiacSigns[sign]}</Text>
    </View>
    <Text style={styles.zodiacName}>{name}</Text>
  </View>
);

export default function HomeScreen({ navigation }) {
  const todayMatches = [
    { sign: "aries", name: "Aries", color: "#FFB6C1", category: "LOVE" },
    { sign: "libra", name: "Libra", color: "#DDA0DD", category: "FRIENDSHIP" },
    { sign: "capricorn", name: "Capricorn", color: "#D2B48C", category: "CAREER" }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Today's Matches Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's Matches</Text>
        
        <View style={styles.categoriesRow}>
          <Text style={styles.category}>LOVE</Text>
          <Text style={styles.category}>FRIENDSHIP</Text>
          <Text style={styles.category}>CAREER</Text>
        </View>

        <View style={styles.zodiacRow}>
          {todayMatches.map((match, index) => (
            <ZodiacSign 
              key={index}
              sign={match.sign}
              name={match.name}
              color={match.color}
            />
          ))}
        </View>
      </View>

      {/* Today's Star Ratings Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.cardTitle}>Today's Star Ratings</Text>
            <Text style={styles.subtitle}>YOUR GENERAL MOOD</Text>
          </View>
          <Text style={styles.moodEmoji}>😐</Text>
        </View>

        <View style={styles.ratingsGrid}>
          <View style={styles.ratingRow}>
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>SEX</Text>
              <StarRating rating={2} />
            </View>
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>HUSTLE</Text>
              <StarRating rating={3} />
            </View>
          </View>

          <View style={styles.ratingRow}>
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>VIBE</Text>
              <StarRating rating={2} />
            </View>
            <View style={styles.ratingItem}>
              <Text style={styles.ratingLabel}>SUCCESS</Text>
              <StarRating rating={3} />
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.learnMoreButton}>
          <Text style={styles.learnMoreText}>LEARN MORE →</Text>
        </TouchableOpacity>
      </View>

      {/* Additional space at bottom */}
      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    paddingTop: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2C2C2E",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
    letterSpacing: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 25,
  },
  moodEmoji: {
    fontSize: 40,
  },
  categoriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    marginTop: 10,
  },
  category: {
    fontSize: 14,
    fontWeight: "600",
    color: "#8E8E93",
    letterSpacing: 1,
  },
  zodiacRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  zodiacContainer: {
    alignItems: "center",
    flex: 1,
  },
  zodiacCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  zodiacSymbol: {
    fontSize: 32,
    color: "#2C2C2E",
    fontWeight: "bold",
  },
  zodiacName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C2C2E",
  },
  ratingsGrid: {
    marginBottom: 25,
  },
  ratingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  ratingItem: {
    flex: 1,
    alignItems: "center",
  },
  ratingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C2C2E",
    marginBottom: 8,
  },
  starContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  star: {
    fontSize: 20,
    marginHorizontal: 2,
  },
  learnMoreButton: {
    alignSelf: "center",
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  learnMoreText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF6B6B",
    letterSpacing: 1,
  },
});