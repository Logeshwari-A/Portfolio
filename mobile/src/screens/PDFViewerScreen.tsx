import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, View, ActivityIndicator, Text, Linking, Pressable } from "react-native";
import { Asset } from "expo-asset";
import { RootStackParamList } from "../navigation/AppNavigator";
import { theme } from "../theme";
import { useState, useEffect } from "react";

type Props = NativeStackScreenProps<RootStackParamList, "PDFViewer">;

const portfolioAsset = Asset.fromModule(
  require("../../assets/portfolio/Logeshwari_A_Portfolio.pdf"),
);

export function PDFViewerScreen({ navigation }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const openPdf = async () => {
      try {
        await portfolioAsset.downloadAsync();
        const uri = portfolioAsset.localUri ?? portfolioAsset.uri;

        if (!uri) {
          setError("Portfolio file not found");
          return;
        }

        const supported = await Linking.canOpenURL(uri);
        if (!supported) {
          setError("Cannot open PDF on this device");
          return;
        }

        await Linking.openURL(uri);
        // Auto-navigate back after opening
        setTimeout(() => navigation.goBack(), 300);
      } catch (err) {
        setError("Failed to open portfolio PDF");
      } finally {
        setLoading(false);
      }
    };

    openPdf();
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Opening portfolio...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable
          style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.retryButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.infoText}>Opening portfolio in your default PDF viewer...</Text>
      <Pressable
        style={({ pressed }) => [styles.retryButton, pressed && styles.retryButtonPressed]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.retryButtonText}>Go Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    gap: theme.spacing.md,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    color: theme.colors.primary,
    fontSize: theme.typography.body,
  },
  infoText: {
    color: theme.colors.primary,
    fontSize: theme.typography.body,
    textAlign: "center",
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  errorText: {
    color: "#EF4444",
    fontSize: theme.typography.body,
    textAlign: "center",
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  retryButtonPressed: {
    opacity: 0.85,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: theme.typography.body,
  },
});
