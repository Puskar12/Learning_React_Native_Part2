import AppLogoImage from "@/components/AppLogoImage";
import WelcomeText from "@/components/WelcomeText";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
    style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}
    >
    <AppLogoImage />
    <WelcomeText />
    <Text>The Best App You Can Use !</Text>
    </View>
  );
}
