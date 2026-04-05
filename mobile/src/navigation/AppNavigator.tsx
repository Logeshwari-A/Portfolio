import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/HomeScreen";
import { ProjectLinksScreen } from "../screens/ProjectLinksScreen";
import { PDFViewerScreen } from "../screens/PDFViewerScreen";
import { theme } from "../theme";

export type RootStackParamList = {
  Home: undefined;
  ProjectLinks: undefined;
  PDFViewer: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.primary,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Portfolio" }} />
        <Stack.Screen
          name="ProjectLinks"
          component={ProjectLinksScreen}
          options={{ title: "All Project Links" }}
        />
        <Stack.Screen
          name="PDFViewer"
          component={PDFViewerScreen}
          options={{ title: "Portfolio PDF", headerBackTitle: "Back" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
