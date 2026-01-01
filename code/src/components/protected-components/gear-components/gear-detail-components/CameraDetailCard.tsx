import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { useTheme } from "../../../../context/themeContext";
import { ThemeType } from "../../../../types/others/themeType";
import { FontSizes } from "../../../../constants/typography";
import { CameraType } from "../../../../types/models/gear-wiki/gearType";
import { scaleValues } from "../../../../constants";

type CameraDetailCardProps = {
  item: CameraType;
};

const CameraDetailCard = ({ item }: CameraDetailCardProps) => {
  const { theme, fonts } = useTheme();
  const styles = createStyles(theme, fonts);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header Section */}
      <View style={[styles.header, { backgroundColor: item.VisualAssets.PrimaryColor }]}>
        <Text style={styles.seriesText}>{item.Series}</Text>
        <Text style={styles.modelName}>{item.ModelName}</Text>
        <Text style={styles.nickname}>{item.Lore.Nickname}</Text>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{item.Lore.Description}</Text>
      </View>

      {/* Core Specifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Core Specifications</Text>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Sensor</Text>
          <Text style={styles.specValue}>{item.CoreSpecs.Sensor.Type}</Text>
        </View>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Resolution</Text>
          <Text style={styles.specValue}>{item.CoreSpecs.Sensor.Megapixels} MP</Text>
        </View>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Crop Factor</Text>
          <Text style={styles.specValue}>{item.CoreSpecs.Sensor.CropFactor}x (Micro Four Thirds)</Text>
        </View>
        
        <View style={styles.specRow}>
          <Text style={styles.specLabel}>Image Stabilization</Text>
          <Text style={styles.specValue}>{item.CoreSpecs.StabilizationStops} stops</Text>
        </View>
      </View>

      {/* Computational Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Computational Features</Text>
        
        <View style={styles.featureRow}>
          <Text style={styles.featureIcon}>{item.ComputationalFeatures.LiveNd ? "✅" : "❌"}</Text>
          <Text style={styles.featureText}>Live ND Filter</Text>
        </View>
        
        <View style={styles.featureRow}>
          <Text style={styles.featureIcon}>{item.ComputationalFeatures.LiveComposite ? "✅" : "❌"}</Text>
          <Text style={styles.featureText}>Live Composite</Text>
        </View>
      </View>

      {/* Advanced Specifications */}
      {item.AdvancedSpecs && (
        <>
          {/* Video Specs */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Video Capabilities</Text>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Max Resolution</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Video.MaxResolution}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Bit Depth</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Video.BitDepth}</Text>
            </View>
            
            {item.AdvancedSpecs.Video.LogProfiles.length > 0 && (
              <View style={styles.specRow}>
                <Text style={styles.specLabel}>Log Profiles</Text>
                <Text style={styles.specValue}>{item.AdvancedSpecs.Video.LogProfiles.join(", ")}</Text>
              </View>
            )}
          </View>

          {/* Autofocus */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Autofocus System</Text>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Type</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Autofocus.Type}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>AF Points</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Autofocus.Points}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Subject Detection</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Autofocus.SubjectDetection.join(", ")}</Text>
            </View>
          </View>

          {/* Build Quality */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Build & Durability</Text>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Body Material</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Build.Material}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Shutter Life</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Build.ShutterLife.toLocaleString()} actuations</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Weather Sealing</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Build.WeatherProofRating}</Text>
            </View>
          </View>

          {/* Connectivity */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Connectivity</Text>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>USB Type</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Connectivity.UsbType}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>USB Charging</Text>
              <Text style={styles.specValue}>{item.AdvancedSpecs.Connectivity.ChargingSupported ? "Supported" : "Not Supported"}</Text>
            </View>
          </View>
        </>
      )}

      {/* EXIF Identifiers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>EXIF Identifiers</Text>
        <Text style={styles.exifText}>{item.ExifIdentifiers.join(", ")}</Text>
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
    seriesText: {
      fontSize: 14,
      fontWeight: "600",
      color: "#FFF",
      opacity: 0.9,
      marginBottom: 4,
    },
    modelName: {
      fontSize: 28,
      fontWeight: "700",
      color: "#FFF",
      textAlign: "center",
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
      alignItems: "center",
      paddingVertical: scaleValues.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: "#F0F0F0",
    },
    specLabel: {
      fontSize: 14,
      color: "#666",
      flex: 1,
    },
    specValue: {
      fontSize: 14,
      fontWeight: "600",
      color: "#1A1A1A",
      flex: 1,
      textAlign: "right",
    },
    featureRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: scaleValues.spacing.sm,
    },
    featureIcon: {
      fontSize: 18,
      marginRight: scaleValues.spacing.sm,
    },
    featureText: {
      fontSize: 14,
      color: "#333",
    },
    exifText: {
      fontSize: 13,
      color: "#666",
      fontFamily: "monospace",
    },
  });
};

export default CameraDetailCard;
