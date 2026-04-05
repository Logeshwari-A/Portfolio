import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Linking, Pressable, StyleSheet, Text, View, ImageBackground, Image } from "react-native";
import { HeroData } from "../../types/portfolio";
import { theme } from "../../theme";
import { PrimaryButton } from "../ui/PrimaryButton";
import { LinkedInIcon, GitHubIcon, InstagramIcon } from "../ui/Icons";

type HeroSectionProps = {
  hero: HeroData;
};

const heroBanner = require("../../../assets/images/hero/banner-bg-img.jpg");
const heroAvatar = require("../../../assets/images/hero/user-img.jpeg");
const rotatingRoles = [
  "Frontend Developer",
  "Full Stack Developer",
  "Mobile App Developer",
  "UI/UX Designer",
];

export function HeroSection({ hero }: HeroSectionProps) {
  const reveal = useRef(new Animated.Value(0)).current;
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const roleIndexRef = useRef(0);
  const [displayRole, setDisplayRole] = useState(rotatingRoles[0]);
  const roleOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(reveal, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [reveal]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (roleIndexRef.current + 1) % rotatingRoles.length;

      Animated.sequence([
        Animated.timing(roleOpacity, {
          toValue: 0,
          duration: 260,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(roleOpacity, {
          toValue: 1,
          duration: 260,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();

      setDisplayRole(rotatingRoles[nextIndex]);
      roleIndexRef.current = nextIndex;
    }, 2200);

    return () => clearInterval(timer);
  }, [roleOpacity]);

  const openUrl = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  const socialIconMap: Record<string, React.ReactNode> = {
    LinkedIn: <LinkedInIcon width={18} height={18} />,
    GitHub: <GitHubIcon width={18} height={18} />,
    Instagram: <InstagramIcon width={18} height={18} />,
  };

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: reveal,
          transform: [
            {
              translateY: reveal.interpolate({
                inputRange: [0, 1],
                outputRange: [18, 0],
              }),
            },
          ],
        },
      ]}
    >
      <ImageBackground source={heroBanner} style={styles.banner} imageStyle={styles.bannerImage}>
        <Image source={heroAvatar} style={styles.avatar} accessibilityLabel="Profile photo" />
      </ImageBackground>

      <Text style={styles.name} accessibilityRole="header">
        {hero.name}
      </Text>
      <Animated.Text
        style={[
          styles.role,
          {
            opacity: roleOpacity,
            transform: [
              {
                translateY: roleOpacity.interpolate({
                  inputRange: [0, 1],
                  outputRange: [8, 0],
                }),
              },
            ],
          },
        ]}
      >
        {displayRole}
      </Animated.Text>
      <Text style={styles.location}>{hero.location}</Text>

      <View style={styles.linksRow}>
        {hero.socialLinks.map((item) => (
          <Pressable
            key={item.label}
            onHoverIn={() => setHoveredLink(item.label)}
            onHoverOut={() => setHoveredLink((current) => (current === item.label ? null : current))}
            onPress={() => void openUrl(item.url)}
            style={({ pressed }) => [styles.linkChip, hoveredLink === item.label && styles.linkChipHovered, pressed && styles.linkChipPressed]}
            accessibilityRole="button"
            accessibilityLabel={`Open ${item.label}`}
          >
            {socialIconMap[item.label]}
          </Pressable>
        ))}
      </View>

      <PrimaryButton
        label="Get in touch"
        onPress={() => {
          void openUrl(hero.primaryContactUrl);
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: theme.spacing.xxl,
    paddingVertical: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
  banner: {
    width: "100%",
    height: 240,
    borderRadius: theme.radius.lg,
    overflow: "hidden",
    marginBottom: theme.spacing.md,
    justifyContent: "flex-end",
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.muted,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  bannerImage: {
    borderRadius: theme.radius.lg,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: theme.colors.surface,
  },
  name: {
    color: theme.colors.heading,
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  role: {
    color: theme.colors.subheading,
    fontSize: theme.typography.title,
    fontWeight: "600",
  },
  location: {
    color: theme.colors.secondary,
    fontSize: theme.typography.body,
    marginBottom: theme.spacing.sm,
  },
  linksRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  linkChip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.round,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.muted,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  linkChipHovered: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    transform: [{ translateY: -1 }],
  },
  linkChipPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
});
