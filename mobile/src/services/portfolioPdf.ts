import { Asset } from "expo-asset";
import * as Sharing from "expo-sharing";
import { Linking, Platform } from "react-native";

const portfolioAsset = Asset.fromModule(
  require("../../assets/portfolio/Logeshwari_A_Portfolio.pdf"),
);

export async function openOrSharePortfolioPdf(): Promise<void> {
  await portfolioAsset.downloadAsync();

  const sourceUri = portfolioAsset.localUri ?? portfolioAsset.uri;
  if (!sourceUri) {
    throw new Error("Portfolio file URI is unavailable");
  }

  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.open(sourceUri, "_blank", "noopener,noreferrer");
      return;
    }

    await Linking.openURL(sourceUri);
    return;
  }

  if (!(await Sharing.isAvailableAsync())) {
    await Linking.openURL(sourceUri);
    return;
  }

  await Sharing.shareAsync(sourceUri, {
    mimeType: "application/pdf",
    dialogTitle: "Download Portfolio",
    UTI: "com.adobe.pdf",
  });
}
