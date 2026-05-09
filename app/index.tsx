import React, { useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";

const HomeScreen = () => {
  const item = Array.from({ length: 5 }, (_, i) => `Item ${i + 1}`);
  const [isDarkMode, setIsDarkMode] = useState(false);
  return (
    <ScrollView
      style={{
        flex: 1,
        padding: 10,
      }}
      contentContainerStyle={{
        padding: 16,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {item.map((item) => (
        <View
          key={item}
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 10,
            marginBottom: 10,
            shadowColor: "#000",
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 2,
          }}
        >
          <Text key={item}>{item}</Text>
        </View>
      ))}

      <Button
        color={"green"}
        title="heelo i am button"
        onPress={() => alert("hello world")}
      />

      <Switch
        value={isDarkMode}
        onValueChange={setIsDarkMode}
        trackColor={{ false: "brown", true: "rgb(255, 0, 0)" }}
        thumbColor={"yellow"}
      />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
