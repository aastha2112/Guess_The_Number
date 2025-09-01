import {
  Alert,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import PrimearyButton from "../components/ui/PrimearyButton";
import { useState } from "react";
import Colors from "../constants/theme";
import Title from "../components/ui/Title";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";

const StartGameScreen = ({ onPickNum }) => {
  const [enteredNum, setEnteredNum] = useState("");

  const { width, height } = useWindowDimensions();

  function numberInputHandler(inputVal) {
    setEnteredNum(inputVal);
  }

  function resetInputHandler() {
    setEnteredNum("");
  }

  function confirmInputHandler() {
    const chosenNum = parseInt(enteredNum);
    if (isNaN(chosenNum) || chosenNum <= 0 || chosenNum > 99) {
      Alert.alert(
        "Invalid Number!",
        "Please choose a number between 0 and 99.",
        [{ text: "Okay!", style: "destructive", onPress: resetInputHandler }]
      );
      return;
    }

    onPickNum(chosenNum);
  }

  const marginTopDistance = height < 380 ? 30 : 100;

  return (
    <ScrollView>
      <KeyboardAvoidingView style={styles.screen} behavior="position">
        <View style={[styles.rootCont, { marginTop: marginTopDistance }]}>
          <Title>Guess my Number!</Title>
          <Card>
            <InstructionText>Enter a number</InstructionText>
            <TextInput
              style={styles.numberInput}
              maxLength={2}
              keyboardType="number-pad"
              value={enteredNum}
              onChangeText={numberInputHandler}
            />
            <View style={styles.btnsCont}>
              <View style={styles.btnCont}>
                <PrimearyButton onBtnPress={resetInputHandler}>
                  Reset
                </PrimearyButton>
              </View>
              <View style={styles.btnCont}>
                <PrimearyButton onBtnPress={confirmInputHandler}>
                  Confirm
                </PrimearyButton>
              </View>
            </View>
          </Card>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

export default StartGameScreen;

// const deviceHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  rootCont: {
    flex: 1,
    // marginTop: deviceHeight < 380 ? 30 : 100,
    alignItems: "center",
  },

  numberInput: {
    height: 70,
    width: 50,
    fontSize: 32,
    borderBottomColor: Colors.accent500,
    borderBottomWidth: 2,
    color: Colors.accent500,
    marginVertical: 8,
    fontWeight: "bold",
    textAlign: "center",
  },

  btnsCont: {
    flexDirection: "row",
  },
  btnCont: {
    flex: 1,
  },
});
