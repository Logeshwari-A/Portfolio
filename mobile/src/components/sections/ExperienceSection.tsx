import { StyleSheet, Text, View } from "react-native";
import { ExperienceItem } from "../../types/portfolio";
import { theme } from "../../theme";
import { Section } from "../ui/Section";

type ExperienceSectionProps = {
  items: ExperienceItem[];
};

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <Section label="Experience" delayMs={260}>
      {items.map((item) => (
        <View key={item.role} style={styles.card}>
          <Text style={styles.role}>{item.role}</Text>
          <Text style={styles.meta}>
            {item.startYear} - {item.endYear} | {item.location}
          </Text>
          <View style={styles.pointsWrap}>
            {item.bulletPoints.map((point) => (
              <Text key={point} style={styles.point}>
                • {point}
              </Text>
            ))}
          </View>
        </View>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  role: {
    color: theme.colors.heading,
    fontSize: 22,
    fontWeight: "700",
  },
  meta: {
    color: theme.colors.subheading,
    fontSize: theme.typography.small,
    fontWeight: "500",
  },
  pointsWrap: {
    gap: theme.spacing.xs,
  },
  point: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
    lineHeight: 25,
  },
});
