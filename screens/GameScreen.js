import {
  View,
  StyleSheet,
  Alert,
  FlatList,
  useWindowDimensions,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Title from "../components/ui/Title";
import { useState, useEffect } from "react";
import NumberCont from "../components/game/NumberCont";
import PrimearyButton from "../components/ui/PrimearyButton";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";
import GuessLogItem from "../components/ui/GuessLogItem";

function generateRandomNum(min, max, exclude) {
  const randomNum = Math.floor(Math.random() * (max - min)) + min;
  if (randomNum === exclude) {
    return generateRandomNum(min, max, exclude);
  } else {
    return randomNum;
  }
}

const GameScreen = ({ userNum, onGameOver }) => {
  const initialGuess = generateRandomNum(1, 100, userNum);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([]);

  const { width, height } = useWindowDimensions();

  useEffect(() => {
    minBoundary = 1;
    maxBoundary = 100;
  }, []);

  useEffect(() => {
    if (currentGuess === userNum) {
      onGameOver(guessRounds.length);
    }
  }, [currentGuess, userNum, onGameOver]);

  function nextGuessHandler(direction) {
    if (
      (direction === "lower" && currentGuess < userNum) ||
      (direction === "greater" && currentGuess > userNum)
    ) {
      Alert.alert(`Don't lie! `, "You know that this is wrong.", [
        { text: "Oops! Sorry.", style: "cancel" },
      ]);
      return;
    }

    if (direction == "lower") {
      maxBoundary = currentGuess;
    } else {
      minBoundary = currentGuess + 1;
    }
    const newRandomNum = generateRandomNum(
      minBoundary,
      maxBoundary,
      currentGuess
    );
    setCurrentGuess(newRandomNum);
    setGuessRounds((prevRounds) => [newRandomNum, ...prevRounds]);
  }

  const guessRoundListLength = guessRounds.length;

  let content = (
    <>
      <NumberCont>{currentGuess}</NumberCont>
      <Card>
        <InstructionText style={styles.instructionText}>
          Higher or Lower?
        </InstructionText>
        <View style={styles.btnsCont}>
          <View style={styles.btnCont}>
            <PrimearyButton onBtnPress={nextGuessHandler.bind(this, "lower")}>
              <Ionicons name="remove" size={24} color={"white"} />
            </PrimearyButton>
          </View>
          <View style={styles.btnCont}>
            <PrimearyButton onBtnPress={nextGuessHandler.bind(this, "greater")}>
              <Ionicons name="add" size={24} color={"white"} />
            </PrimearyButton>
          </View>
        </View>
      </Card>
    </>
  );

  if (width > 500) {
    content = (
      <>
        <InstructionText style={styles.instructionText}>
          Higher or Lower?
        </InstructionText>
        <View style={styles.btnContWide}>
          <View style={styles.btnCont}>
            <PrimearyButton onBtnPress={nextGuessHandler.bind(this, "lower")}>
              <Ionicons name="remove" size={24} color={"white"} />
            </PrimearyButton>
          </View>
          <NumberCont>{currentGuess}</NumberCont>
          <View style={styles.btnCont}>
            <PrimearyButton onBtnPress={nextGuessHandler.bind(this, "greater")}>
              <Ionicons name="add" size={24} color={"white"} />
            </PrimearyButton>
          </View>
        </View>
      </>
    );
  }
  return (
    <View style={styles.screen}>
      <Title>Opponent's Guess</Title>
      {content}
      <View style={styles.listCont}>
        <FlatList
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem
              roundNum={guessRoundListLength - itemData.index}
              guess={itemData.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
};

export default GameScreen;

const deviceHeight = Dimensions.get("window").height;
console.log(deviceHeight, "height");

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 30,
    alignItems: "center",
    marginVertical: deviceHeight < 380 ? 2 : 50,
  },
  instructionText: {
    marginBottom: 12,
  },
  btnsCont: {
    flexDirection: "row",
  },
  btnCont: {
    flex: 1,
  },
  btnContWide: {
    flexDirection: "row",
    alignItems: "center",
  },
  listCont: {
    flex: 1,
    padding: 16,
  },
});
