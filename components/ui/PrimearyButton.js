import { StyleSheet, View, Text, Pressable } from "react-native";
import Colors from "../../constants/theme";

const PrimearyButton = ({ children, onBtnPress }) => {
  return (
    <View style={styles.btnOuterCont}>
      <Pressable
        onPress={onBtnPress}
        style={({ pressed }) =>
          pressed ? [styles.btnInnerCont, styles.pressed] : styles.btnInnerCont
        }
        android_ripple={{ color: Colors.primary600 }}
      >
        <Text style={styles.btnText}>{children}</Text>
      </Pressable>
    </View>
  );
};

export default PrimearyButton;

const styles = StyleSheet.create({
  btnOuterCont: {
    borderRadius: 28,
    margin: 4,
    overflow: "hidden",
  },
  btnInnerCont: {
    backgroundColor: Colors.primary500,
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
  },
  btnText: {
    color: "white",
    textAlign: "center",
  },
  pressed: {
    opacity: 0.75,
  },
});
