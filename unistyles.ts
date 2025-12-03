import { StyleSheet } from "react-native-unistyles";

const lightTheme = {
  colors: {
    bg: "white",
    text: "black",
    link: "blue",
    // any nesting, spreading, arrays, etc.
  },
  // functions, external imports, etc.
  gap: (v: number) => v * 8,
};

const darkTheme = {
  colors: {
    bg: "black",
    text: "white",
    link: "lightblue",
  },
  gap: (v: number) => v * 8,
};

const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

type AppThemes = typeof appThemes;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
}

const settings = {
  adaptiveThemes: true,
};

StyleSheet.configure({
  themes: appThemes,
  settings,
});
