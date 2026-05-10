// import { useState } from "react";
// import { Image, Pressable, Text, TextInput, View } from "react-native";

// export default function HomeScreen() {
//   const [name, setName] = useState("");
//   return (
//     <View>
//       <Text numberOfLines={3}>
//         aliquam nihil adipisci! Nihil repudiandae nulla odio eligendi laudantium
//         est aspernatur eos?
//       </Text>
//       {/* remote image from the internet */}
//       {/* <Image
//         source={{
//           uri: "https://reactnative.dev/img/tiny_logo.png",
//         }}
//         style={{ width: 100, height: 100 }}
//       /> */}
//       {/* local image from the project */}
//       <Image
//         source={require("../assets/images/newimg.png")}
//         style={{ width: 100, height: 100 }}
//         // blurRadius={10}
//       />
//       <TextInput
//         placeholder="enter your name"
//         value={name}
//         onChangeText={setName}
//         placeholderTextColor={"red"}
//         style={{
//           borderWidth: 1,
//           borderColor: "#ddd",
//           marginTop: 10,
//           paddingLeft: 10,
//           fontSize: 24,
//           borderRadius: 10,
//         }}
//       />

//       <Pressable
//         // onLongPress={}
//         // onPressIn={}
//         // onPressOut={}
//         onPress={() => alert("button pressed")}
//         style={({ pressed }) => ({
//           backgroundColor: pressed ? "#4a42d4" : "#6c63ff",
//         })}
//         hitSlop={{
//           top: 10,
//         }}
//       >
//         {({ pressed }) =>
//           pressed ? <Text>pressed</Text> : <Text>not pressed</Text>
//         }
//       </Pressable>
//     </View>
//   );
// }

// --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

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





















import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const USERS = [
  { id: "1", name: "alice", role: "designer" },
  { id: "2", name: "bob", role: "developer" },
];

const HomeScreen = () => {
  return (
    <View>
      <FlatList
        data={USERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, backgroundColor: "green" }}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        ItemSeparatorComponent={() => {
          <View style={{ height: 1, backgroundColor: "black" }} />;
        }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
