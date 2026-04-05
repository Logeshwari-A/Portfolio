import { StyleSheet, View } from "react-native";
import { theme } from "../../theme";

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
});
