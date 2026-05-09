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
