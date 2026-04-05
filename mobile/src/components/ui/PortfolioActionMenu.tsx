import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme";
import { useState } from "react";

type PortfolioActionMenuProps = {
  onView: () => void;
  onDownload: () => void;
};

export function PortfolioActionMenu({ onView, onDownload }: PortfolioActionMenuProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [triggerHovered, setTriggerHovered] = useState(false);
  const [viewHovered, setViewHovered] = useState(false);
  const [downloadHovered, setDownloadHovered] = useState(false);
  const [cancelHovered, setCancelHovered] = useState(false);

  if (showMenu) {
    return (
      <View style={styles.menuContainer}>
        <Pressable
          onHoverIn={() => setViewHovered(true)}
          onHoverOut={() => setViewHovered(false)}
          style={({ pressed }) => [styles.menuItem, viewHovered && styles.menuItemHovered, pressed && styles.menuItemPressed]}
          onPress={() => {
            onView();
            setShowMenu(false);
          }}
        >
          <Text style={styles.menuText}>View Portfolio</Text>
        </Pressable>
        <Pressable
          onHoverIn={() => setDownloadHovered(true)}
          onHoverOut={() => setDownloadHovered(false)}
          style={({ pressed }) => [styles.menuItem, downloadHovered && styles.menuItemHovered, pressed && styles.menuItemPressed]}
          onPress={() => {
            onDownload();
            setShowMenu(false);
          }}
        >
          <Text style={styles.menuText}>Download PDF</Text>
        </Pressable>
        <Pressable
          onHoverIn={() => setCancelHovered(true)}
          onHoverOut={() => setCancelHovered(false)}
          style={({ pressed }) => [styles.cancelButton, cancelHovered && styles.cancelButtonHovered, pressed && styles.cancelButtonPressed]}
          onPress={() => setShowMenu(false)}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable
      onHoverIn={() => setTriggerHovered(true)}
      onHoverOut={() => setTriggerHovered(false)}
      style={({ pressed }) => [styles.button, triggerHovered && styles.buttonHovered, pressed && styles.buttonPressed]}
      onPress={() => setShowMenu(true)}
      accessibilityRole="button"
      accessibilityLabel="Portfolio options"
    >
      <Text style={styles.buttonText}>Portfolio</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.muted,
  },
  menuItem: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  menuItemHovered: {
    transform: [{ translateY: -1 }],
    shadowOpacity: 0.12,
    elevation: 3,
  },
  menuItemPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  menuText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: theme.typography.body,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: theme.colors.subheading,
    borderRadius: theme.radius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    alignItems: "center",
    backgroundColor: theme.colors.surface,
  },
  cancelButtonHovered: {
    backgroundColor: theme.colors.muted,
  },
  cancelButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  cancelText: {
    color: theme.colors.primary,
    fontWeight: "700",
    fontSize: theme.typography.body,
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  buttonHovered: {
    transform: [{ translateY: -1 }],
    shadowOpacity: 0.08,
    elevation: 2,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  buttonText: {
    color: theme.colors.primary,
    fontWeight: "600",
    fontSize: theme.typography.body,
  },
});
