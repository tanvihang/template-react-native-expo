import { StyleSheet } from "react-native";
import React from "react";
import { useTheme } from "../../context/themeContext";
import { ThemeType } from "../../types/others/themeType";
import { FontSizes } from "../../constants/typography";
import { SafeAreaView } from "react-native-safe-area-context";
import WeatherComponent from "../../components/protected-components/home-components/WeatherComponent";
import { scaleValues } from "../../constants";

const HomeScreen = () => {
  const { theme, fonts } = useTheme();
  const styles = createStyles(theme, fonts);

  return (

    <SafeAreaView style={styles.container}>
      <WeatherComponent />
    </SafeAreaView>
  );
};

const createStyles = (theme: ThemeType, fonts: FontSizes) => {
  return StyleSheet.create({
    //------CONTAINER------
    container: {
      backgroundColor: theme.backgroundColor,
      flex: 1,
      paddingHorizontal: scaleValues.spacing.md
    },
  });
};


export default HomeScreen;
