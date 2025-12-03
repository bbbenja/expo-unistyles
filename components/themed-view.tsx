import { View, type ViewProps } from "react-native";
import { StyleSheet, UnistylesVariants } from "react-native-unistyles";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
} & UnistylesVariants<typeof styles>;

export function ThemedView({
  style,
  lightColor,
  darkColor,
  mode,
  disabled,
  ...otherProps
}: ThemedViewProps) {
  styles.useVariants({ mode, disabled });
  console.debug("Redraw ThemedView");
  return <View style={[styles.view, style]} {...otherProps} />;
}

const styles = StyleSheet.create((theme) => ({
  view: {
    backgroundColor: theme.colors.bg,
    variants: {
      mode: {
        bordered: {
          borderWidth: 2,
          borderColor: theme.colors.text,
          backgroundColor: theme.colors.bg,
          padding: theme.gap(2),
          borderRadius: 8,
        },
        step: {
          // transform: [{ rotateX: "50deg" }, { rotateZ: "10deg" }],
          borderBottomWidth: 5,
          borderBottomColor: theme.colors.text,
          paddingBottom: theme.gap(4),
        },
        transparent: {
          backgroundColor: theme.colors.bg,
        },
      },
      disabled: {
        true: {
          opacity: 0.3,
        },
      },
    },
    compoundVariants: [
      {
        mode: "step",
        disabled: true,
        styles: {
          transform: [{ rotateX: "50deg" }, { rotateZ: "10deg" }],
        },
      },
    ],
  },
}));
