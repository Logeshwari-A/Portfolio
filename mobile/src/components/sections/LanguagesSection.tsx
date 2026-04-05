import { View, StyleSheet } from "react-native";
import { Section } from "../ui/Section";
import { Chip } from "../ui/Chip";
import { theme } from "../../theme";

type LanguagesSectionProps = {
  languages: string[];
};

export function LanguagesSection({ languages }: LanguagesSectionProps) {
  return (
    <Section label="Languages" delayMs={440}>
      <View style={styles.wrap}>
        {languages.map((language) => (
          <Chip key={language} value={language} />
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
