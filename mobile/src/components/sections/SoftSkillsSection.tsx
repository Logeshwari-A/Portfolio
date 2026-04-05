import { View, StyleSheet } from "react-native";
import { Section } from "../ui/Section";
import { Chip } from "../ui/Chip";
import { theme } from "../../theme";

type SoftSkillsSectionProps = {
  skills: string[];
};

export function SoftSkillsSection({ skills }: SoftSkillsSectionProps) {
  return (
    <Section label="Soft skills" delayMs={140}>
      <View style={styles.wrap}>
        {skills.map((skill) => (
          <Chip key={skill} value={skill} />
        ))}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
});
