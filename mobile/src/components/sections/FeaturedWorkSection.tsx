import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View, Image } from "react-native";
import { FeaturedWorkItem } from "../../types/portfolio";
import { theme } from "../../theme";
import { Section } from "../ui/Section";
import { openOrSharePortfolioPdf } from "../../services/portfolioPdf";
import { PortfolioActionMenu } from "../ui/PortfolioActionMenu";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";

type FeaturedWorkSectionProps = {
  items: FeaturedWorkItem[];
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

const featuredImageMap = {
  "feature-1": require("../../../assets/images/featured/feature-img-1.jpg"),
  "feature-2": require("../../../assets/images/featured/feature-img-2.jpg"),
  "recipe-book": require("../../../assets/images/featured/recipe_book.jpg"),
};

export function FeaturedWorkSection({ items, navigation }: FeaturedWorkSectionProps) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  const openUrl = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <Section label="Featured work" delayMs={200}>
      <PortfolioActionMenu
        onView={() => navigation.navigate("PDFViewer")}
        onDownload={() => {
          void openOrSharePortfolioPdf();
        }}
      />

      {items.map((item) => (
        <Pressable
          key={item.title}
          onHoverIn={() => setHoveredTitle(item.title)}
          onHoverOut={() => setHoveredTitle((current) => (current === item.title ? null : current))}
          style={({ pressed }) => [styles.card, hoveredTitle === item.title && styles.cardHovered, pressed && styles.cardPressed]}
          onPress={() => {
            void openUrl(item.link);
          }}
          accessibilityRole="button"
          accessibilityLabel={`Open featured project ${item.title}`}
        >
          <Image source={featuredImageMap[item.imageKey]} style={styles.image} accessibilityLabel={item.title} />
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.roles}>{item.roles.join(", ")}</Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.stack}>Stack: {item.stack}</Text>
        </Pressable>
      ))}
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 1,
  },
  cardHovered: {
    borderColor: theme.colors.primary,
    transform: [{ translateY: -2 }],
    shadowOpacity: 0.07,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.sm,
  },
  title: {
    color: theme.colors.heading,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  roles: {
    color: theme.colors.subheading,
    fontSize: theme.typography.small,
    fontWeight: "500",
  },
  description: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
    lineHeight: 25,
  },
  stack: {
    color: theme.colors.primary,
    fontSize: theme.typography.small,
    fontWeight: "500",
  },
});
