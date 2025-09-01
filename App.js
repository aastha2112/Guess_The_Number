import { useState } from "react";
import { StyleSheet, ImageBackground, SafeAreaView } from "react-native";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import StartGameScreen from "./screens/StartGameScreen";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import GameScreen from "./screens/GameScreen";
import Colors from "./constants/theme";
import GameOverScreen from "./screens/GameOverScreen";

export default function App() {
  const [userEnteredNum, setUserEnteredNum] = useState();
  const [gameOver, setGameOver] = useState(true);
  const [gameRounds, setGameRounds] = useState(0);

  const [fontsLoaded] = useFonts({
    "open-sans": require("./assets/fonts/OpenSans-Regular.ttf"),
    "open-sans-bold": require("./assets/fonts/OpenSans-Bold.ttf"),
  });
  if (!fontsLoaded) {
    return <AppLoading />;
  }

  let screen = <StartGameScreen onPickNum={startGameHandler} />;

  if (userEnteredNum) {
    screen = (
      <GameScreen userNum={userEnteredNum} onGameOver={gameOverHandler} />
    );
  }

  if (gameOver && userEnteredNum) {
    screen = (
      <GameOverScreen
        roundsNum={gameRounds}
        userNum={userEnteredNum}
        onStartNewGame={startNewGameHandler}
      />
    );
  }

  function startGameHandler(pickedNum) {
    setUserEnteredNum(pickedNum);
    setGameOver(false);
  }

  function gameOverHandler(numOfRounds) {
    setGameOver(true);
    setGameRounds(numOfRounds);
  }

  function startNewGameHandler() {
    setUserEnteredNum(null);
    setGameRounds(0);
  }
  return (
    <>
      <StatusBar style="light" />
      <LinearGradient
        colors={[Colors.primary700, Colors.accent500]}
        style={styles.rootScreen}
      >
        <ImageBackground
          source={require("./assets/images/backgroundImage.avif")}
          resizeMode="cover"
          style={styles.rootScreen}
          imageStyle={styles.backgroundImage}
        >
          <SafeAreaView style={styles.rootScreen}>{screen}</SafeAreaView>
        </ImageBackground>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.15,
  },
});
