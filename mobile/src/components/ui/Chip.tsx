import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme";

type ChipProps = {
  value: string;
};

export function Chip({ value }: ChipProps) {
  return (
    <View style={styles.chip}>
      <Text style={styles.text}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.round,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.muted,
  },
  text: {
    color: theme.colors.primary,
    fontSize: theme.typography.small,
    fontWeight: "500",
  },
});
