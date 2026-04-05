import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AboutSection } from "../components/sections/AboutSection";
import { CertificationsSection } from "../components/sections/CertificationsSection";
import { EducationSection } from "../components/sections/EducationSection";
import { ExperienceSection } from "../components/sections/ExperienceSection";
import { FeaturedWorkSection } from "../components/sections/FeaturedWorkSection";
import { HeroSection } from "../components/sections/HeroSection";
import { LanguagesSection } from "../components/sections/LanguagesSection";
import { ProjectOverviewSection } from "../components/sections/ProjectOverviewSection";
import { SoftSkillsSection } from "../components/sections/SoftSkillsSection";
import { Divider } from "../components/ui/Divider";
import { portfolioData } from "../data/portfolioData";
import { RootStackParamList } from "../navigation/AppNavigator";
import { theme } from "../theme";

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, "Home">>();
  const compact = width < 900;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={[styles.panel, compact ? styles.panelCompact : styles.panelWide]}>
          <HeroSection hero={portfolioData.hero} />
          <Divider />
          <AboutSection
            aboutText={portfolioData.aboutText}
            technicalSkills={portfolioData.technicalSkills}
          />
          <Divider />
          <SoftSkillsSection skills={portfolioData.softSkills} />
          <Divider />
          <FeaturedWorkSection items={portfolioData.featuredWork} navigation={navigation} />
          <Divider />
          <ExperienceSection items={portfolioData.experience} />
          <Divider />
          <EducationSection items={portfolioData.education} />
          <Divider />
          <CertificationsSection items={portfolioData.certifications} />
          <Divider />
          <LanguagesSection languages={portfolioData.languages} />
          <Divider />
          <ProjectOverviewSection
            data={portfolioData.projectOverview}
            onOpenAllProjects={() => navigation.navigate("ProjectLinks")}
          />
          <Divider />
        </View>
      </ScrollView>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  contentContainer: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },
  panel: {
    width: "100%",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
  },
  panelCompact: {
    maxWidth: 760,
    borderRadius: theme.radius.md,
  },
  panelWide: {
    maxWidth: 1080,
    borderRadius: theme.radius.lg,
  },
});
