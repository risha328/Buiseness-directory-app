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
      <Text style={{
        fontFamily: 'appFontBold',
        fontSize: 24,
      }}>Buisness Directory app</Text>
    </View>
  );
}
