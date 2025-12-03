import { StyleSheet } from "react-native-unistyles";

const lightTheme = {
  colors: {
    bg: "white",
    text: "#151718",
    link: "blue",
    header: "#D0D0D0",
    // any nesting, spreading, arrays, etc.
  },
  gradient: {
    header: { start: "#D0D0D0" },
  },
  // functions, external imports, etc.
  gap: (v: number) => v * 8,
};

const darkTheme = {
  colors: {
    bg: "#151718",
    text: "white",
    link: "lightblue",
    header: "#353636",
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
