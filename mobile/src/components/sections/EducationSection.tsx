import { StyleSheet, Text, View } from "react-native";
import { EducationItem } from "../../types/portfolio";
import { theme } from "../../theme";
import { Section } from "../ui/Section";

type EducationSectionProps = {
  items: EducationItem[];
};

export function EducationSection({ items }: EducationSectionProps) {
  return (
    <Section label="Education" delayMs={320}>
      {items.map((item) => (
        <View key={`${item.title}-${item.date}`} style={styles.item}>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  item: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  date: {
    color: theme.colors.subheading,
    fontSize: theme.typography.small,
    fontWeight: "500",
  },
  title: {
    color: theme.colors.heading,
    fontSize: theme.typography.title,
    fontWeight: "700",
  },
  subtitle: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
  },
});
