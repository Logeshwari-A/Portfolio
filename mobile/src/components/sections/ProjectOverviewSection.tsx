import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { ProjectOverviewData } from "../../types/portfolio";
import { theme } from "../../theme";
import { PrimaryButton } from "../ui/PrimaryButton";
import { Section } from "../ui/Section";

type ProjectOverviewSectionProps = {
  data: ProjectOverviewData;
  onOpenAllProjects?: () => void;
};

export function ProjectOverviewSection({ data, onOpenAllProjects }: ProjectOverviewSectionProps) {
  const openUrl = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <Section label="Project overview" delayMs={500}>
      {onOpenAllProjects ? (
        <PrimaryButton label="Open all project links" onPress={onOpenAllProjects} />
      ) : null}

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Case Studies</Text>
        {data.caseStudies.map((item) => (
          <Pressable
            key={item.name}
            onPress={() => {
              void openUrl(item.url);
            }}
            accessibilityRole="button"
            accessibilityLabel={`Open case study ${item.name}`}
          >
            <Text style={styles.link}>{item.name}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Side Projects</Text>
        {data.sideProjects.map((item) => {
          if (item.comingSoon) {
            return (
              <Text key={item.name} style={styles.mutedText}>
                {item.name} (Coming Soon)
              </Text>
            );
          }

          return (
            <Pressable
              key={item.name}
              onPress={() => {
                void openUrl(item.url);
              }}
              accessibilityRole="button"
              accessibilityLabel={`Open side project ${item.name}`}
            >
              <Text style={styles.link}>{item.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
  },
  groupTitle: {
    color: theme.colors.subheading,
    fontSize: theme.typography.small,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  link: {
    color: theme.colors.heading,
    fontSize: 22,
    fontWeight: "600",
  },
  mutedText: {
    color: theme.colors.mutedForeground,
    fontSize: theme.typography.body,
    fontWeight: "500",
  },
});
