import { StyleSheet, Text } from "react-native";
import { Section } from "../ui/Section";
import { theme } from "../../theme";

type CertificationsSectionProps = {
  items: string[];
};

export function CertificationsSection({ items }: CertificationsSectionProps) {
  return (
    <Section label="Certifications & accomplishments" delayMs={380}>
      {items.map((item) => (
        <Text key={item} style={styles.item}>
          • {item}
        </Text>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  item: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
    lineHeight: 26,
  },
});
