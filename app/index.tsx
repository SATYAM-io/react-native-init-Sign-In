import SocialBox from "@/components/SocialBox";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ justifyContent: "center", alignItems: "center", gap: 10 }}>
        <Image
          source={require("../assets/newimages/logo.webp")}
          style={{ height: 80, width: 80 }}
        />
        <Text style={styles.headerTitle}>Sign In</Text>
        <Text style={styles.headerSubtext}>
          Let's experience the joy of telecare AI
        </Text>
      </View>

      {/* email password */}
      <View style={{ marginTop: 20 }}>
        {/* email */}
        <View>
          <Text style={styles.formlabel}>Email Address</Text>
          <View style={{ flexDirection: "row", width: "100%" }}>
            <FontAwesome
              name="envelope"
              style={{ position: "absolute", top: 23, left: 10 }}
              size={15}
            />
            <TextInput
              style={styles.formInput}
              placeholder="Enter your email..."
              placeholderTextColor="gray"
              value={email}
              onChangeText={setEmail}
            />
          </View>
        </View>

        {/* password */}
        <View>
          <Text style={styles.formlabel}>Password</Text>
          <View style={{ flexDirection: "row", width: "100%" }}>
            <FontAwesome
              name="lock"
              style={{ position: "absolute", top: 23, left: 10 }}
              size={15}
            />
            <TextInput
              style={styles.formInput}
              secureTextEntry={true}
              placeholder="Enter your password..."
              placeholderTextColor="gray"
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>
      </View>

      {/* sign in button */}
      <View>
        <Pressable style={styles.authSubmitButton}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Sign In</Text>
          <FontAwesome name="arrow-right" color={"#fff"} />
        </Pressable>
      </View>

      {/* social login */}
      <View style={styles.socialLoginContainer}>
        <SocialBox name="facebook" />
        <SocialBox name="google" />
        <SocialBox name="instagram" />
      </View>

      {/* footer with signup and forgot your password */}

      <View style={styles.footerContainer}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
          <Text>{"Don't"} have an account? </Text>
          <Link style={styles.footerLinks} href={"/"}>
            Sign Up
          </Link>
        </View>
        <Link style={styles.footerLinks} href={"/"}>
          Forgot your password
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f1f1",
    padding: 10,
  },

  headerTitle: {
    fontSize: 50,
    fontWeight: 600,
    marginBottom: 10,
  },

  headerSubtext: {
    fontSize: 18,
    fontWeight: 300,
  },

  formInput: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 15,
    marginVertical: 10,
    paddingLeft: 30,
    width: "100%",
  },
  formlabel: {
    marginTop: 15,
    fontWeight: 600,
    fontSize: 15,
    paddingLeft: 5,
  },

  authSubmitButton: {
    backgroundColor: "rgb(60,200,60)",
    borderWidth: 1,
    padding: 14,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginVertical: 10,
    gap: 10,
  },
  socialLoginContainer: {
    flexDirection: "row",
    marginVertical: 20,
    gap: 10,
    justifyContent: "center",
  },
  footerContainer: {
    marginTop: 15,
    alignItems: "center",
    gap: 10,
  },
  footerLinks: {
    color: "rgb(38, 126, 38)",
    textDecorationLine: "underline",
  },
});
