import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { portfolioData } from "../data/portfolioData";
import { theme } from "../theme";

export function ProjectLinksScreen() {
  const openUrl = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Project Links</Text>
      {[...portfolioData.projectOverview.caseStudies, ...portfolioData.projectOverview.sideProjects].map(
        (project) => (
          <Pressable
            key={project.name}
            onPress={() => {
              void openUrl(project.url);
            }}
            style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
            accessibilityRole="button"
            accessibilityLabel={`Open ${project.name}`}
          >
            <Text style={styles.itemText}>{project.name}</Text>
          </Pressable>
        ),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  heading: {
    color: theme.colors.heading,
    fontSize: theme.typography.heading,
    fontWeight: "800",
  },
  item: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  itemPressed: {
    opacity: 0.88,
  },
  itemText: {
    color: theme.colors.primary,
    fontSize: theme.typography.body,
    fontWeight: "700",
  },
});
