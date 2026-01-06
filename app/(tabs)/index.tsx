import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {

  const {toggleDarkMode, colors} = useTheme();
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.content}>Edit app/index.tsx to edit this screen 123.</Text>
      <TouchableOpacity onPress={toggleDarkMode}><Text>toggle the mode</Text></TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({
  container : {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#ffffff",
      },
  content: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#333",
      }
})