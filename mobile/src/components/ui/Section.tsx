import { ReactNode, useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { theme } from "../../theme";

type SectionProps = {
  label: string;
  children: ReactNode;
  delayMs?: number;
};

export function Section({ label, children, delayMs = 0 }: SectionProps) {
  const { width } = useWindowDimensions();
  const compact = width < 900;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 520,
      delay: delayMs,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [delayMs, progress]);

  const animatedStyle = {
    opacity: progress,
    transform: [
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [14, 0],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.section, compact ? styles.sectionCompact : styles.sectionWide, animatedStyle]}>
      <Text style={styles.label} accessibilityRole="header">
        {label}
      </Text>
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
  sectionCompact: {
    paddingHorizontal: theme.spacing.lg,
  },
  sectionWide: {
    paddingHorizontal: theme.spacing.xxl,
  },
  label: {
    fontSize: theme.typography.sectionLabel,
    color: theme.colors.mutedForeground,
    textTransform: "uppercase",
    letterSpacing: 1.8,
    fontWeight: "600",
  },
  content: {
    gap: theme.spacing.lg,
  },
});
