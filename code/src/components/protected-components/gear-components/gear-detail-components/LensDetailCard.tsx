import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { useTheme } from "../../../../context/themeContext";
import { ThemeType } from "../../../../types/others/themeType";
import { FontSizes } from "../../../../constants/typography";
import { LensType } from "../../../../types/models/gear-wiki/gearType";
import { scaleValues } from "../../../../constants";

type LensDetailCardProps = {
  item: LensType;
};

const LensDetailCard = ({ item }: LensDetailCardProps) => {
  const { theme, fonts } = useTheme();
  const styles = createStyles(theme, fonts);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header Section */}
      <View style={[styles.header, { backgroundColor: item.VisualAssets.PrimaryColor }]}>
        <Text style={styles.brandText}>{item.Brand}</Text>
        <Text style={styles.modelName}>{item.ModelName}</Text>
        <Text style={styles.nickname}>{item.Lore.Nickname}</Text>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{item.Lore.Description}</Text>
      </View>

      {/* Display Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Display Information</Text>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Display Name</Text>
          <Text style={styles.specValue}>{item.DisplayName}</Text>
        </View>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Model Name</Text>
          <Text style={styles.specValue}>{item.ModelName}</Text>
        </View>
      </View>

      {/* EXIF Identifiers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXIF Identifiers</Text>
        <Text style={styles.exifText}>{item.ExifIdentifiers.join("\n")}</Text>
      </View>

      {/* Note: Add more lens-specific specifications here when available in the type definition */}
      <View style={styles.noteSection}>
        <Text style={styles.noteText}>
          💡 More detailed specifications coming soon! Future updates will include focal length, aperture range, optical construction, weight, and more.
        </Text>
      </View>
    </ScrollView>
  );
};

const createStyles = (theme: ThemeType, fonts: FontSizes) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#F8F9FA",
    },
    contentContainer: {
      paddingBottom: scaleValues.spacing.xl,
    },
    header: {
      padding: scaleValues.spacing.xl,
      alignItems: "center",
    },
    brandText: {
      fontSize: 14,
      fontWeight: "600",
      color: "#FFF",
      opacity: 0.9,
      marginBottom: 4,
      textTransform: "uppercase",
    },
    modelName: {
      fontSize: 24,
      fontWeight: "700",
      color: "#FFF",
      textAlign: "center",
      paddingHorizontal: scaleValues.spacing.md,
    },
    nickname: {
      fontSize: 16,
      fontStyle: "italic",
      color: "#FFF",
      opacity: 0.85,
      marginTop: 8,
    },
    section: {
      backgroundColor: "#FFF",
      marginTop: scaleValues.spacing.md,
      paddingHorizontal: scaleValues.spacing.lg,
      paddingVertical: scaleValues.spacing.md,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: "#1A1A1A",
      marginBottom: scaleValues.spacing.md,
    },
    description: {
      fontSize: 15,
      color: "#555",
      lineHeight: 22,
    },
    specRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingVertical: scaleValues.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: "#F0F0F0",
    },
    specLabel: {
      fontSize: 14,
      color: "#666",
      flex: 0.4,
    },
    specValue: {
      fontSize: 14,
      fontWeight: "600",
      color: "#1A1A1A",
      flex: 0.6,
      textAlign: "right",
    },
    exifText: {
      fontSize: 13,
      color: "#666",
      fontFamily: "monospace",
      lineHeight: 20,
    },
    noteSection: {
      backgroundColor: "#FFF9E6",
      marginTop: scaleValues.spacing.md,
      padding: scaleValues.spacing.lg,
      borderLeftWidth: 4,
      borderLeftColor: "#FFD700",
    },
    noteText: {
      fontSize: 13,
      color: "#856404",
      lineHeight: 20,
    },
  });
};

export default LensDetailCard;
