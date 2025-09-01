import { StyleSheet, Text, Platform } from "react-native";
import Colors from "../../constants/theme";

const Title = ({ children }) => {
  return <Text style={styles.title}>{children}</Text>;
};

export default Title;

const styles = StyleSheet.create({
  title: {
    fontFamily: "open-sans-bold",
    fontSize: 24,
    color: "white",
    textAlign: "center",
    borderWidth: Platform.OS === "android" ? 2 : 0,
    // borderColor: Platform.OS === "android" ? Colors.accent500 : "white",
    borderColor: Platform.select({ ios: "white", android: Colors.accent500 }),

    padding: 10,
    maxWidth: "80%",
  },
});
