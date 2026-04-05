import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme";
import { Section } from "../ui/Section";
import { Chip } from "../ui/Chip";

type AboutSectionProps = {
  aboutText: string;
  technicalSkills: string[];
};

export function AboutSection({ aboutText, technicalSkills }: AboutSectionProps) {
  return (
    <Section label="About me" delayMs={80}>
      <Text style={styles.body}>{aboutText}</Text>

      <View style={styles.skillsGroup}>
        <Text style={styles.subLabel}>Technical Skills</Text>
        <View style={styles.skillsWrap}>
          {technicalSkills.map((skill) => (
            <Chip key={skill} value={skill} />
          ))}
        </View>
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  body: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
    lineHeight: 27,
  },
  skillsGroup: {
    gap: theme.spacing.md,
  },
  subLabel: {
    color: theme.colors.subheading,
    fontSize: theme.typography.small,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  skillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
});
