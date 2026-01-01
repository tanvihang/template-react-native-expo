import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { useTheme } from "../../../../context/themeContext";
import { ThemeType } from "../../../../types/others/themeType";
import { FontSizes } from "../../../../constants/typography";
import { scaleValues } from "../../../../constants";

type GearDetailCardProps = {
  category?: string;
};

const GearDetailCard = ({ category }: GearDetailCardProps) => {
  const { theme, fonts } = useTheme();
  const styles = createStyles(theme, fonts);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Empty State */}
      <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>📦</Text>
        <Text style={styles.emptyTitle}>No Details Available</Text>
        <Text style={styles.emptyDescription}>
          {category 
            ? `Details for ${category} items are not yet available.`
            : "The gear item you're looking for couldn't be found."
          }
        </Text>
        <Text style={styles.emptyHint}>
          Please check back later or select a different item.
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
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: scaleValues.spacing.xl,
      paddingBottom: scaleValues.spacing.xl,
    },
    emptyState: {
      alignItems: "center",
      maxWidth: 320,
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: scaleValues.spacing.lg,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: "700",
      color: "#1A1A1A",
      marginBottom: scaleValues.spacing.sm,
      textAlign: "center",
    },
    emptyDescription: {
      fontSize: 16,
      color: "#666",
      textAlign: "center",
      lineHeight: 24,
      marginBottom: scaleValues.spacing.md,
    },
    emptyHint: {
      fontSize: 14,
      color: "#999",
      textAlign: "center",
      fontStyle: "italic",
    },
  });
};

export default GearDetailCard;
