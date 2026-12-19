import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import axios from "axios";

import Animated, {
  FadeIn,
  FadeOut,
  FadeInUp,
  FadeInDown,
} from "react-native-reanimated";

import {signUpSchema} from  "../validation/sign-upSchema"
import { useRouter } from 'expo-router';

const Signup = ({ navigation }) => {
  
const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  // const validateForm = () => {
  //   let newErrors = {};

  //   // Email validation
  //   if (!email.trim()) {
  //     newErrors.email = "Email is required";
  //   } else if (!/\S+@\S+\.\S+/.test(email)) {
  //     newErrors.email = "Enter a valid email";
  //   }

  //   // Password Validation
  //   if (!password) {
  //     newErrors.password = "Password is required";
  //   } else if (password.length < 6) {
  //     newErrors.password = "Password must be at least 6 characters";
  //   }

  //   // Confirm Password Validation
  //   if (!confirmPassword) {
  //     newErrors.confirmPassword = "Password is required";
  //   } else if (password !== confirmPassword) {
  //     newErrors.email = "Passwords do not match";
  //   }

  //   setErrors(newErrors);

  //   return Object.keys(newErrors).length === 0;
  // };

  const validateForm = () => {
    const result = signUpSchema.safeParse({
      email,
      password,
      confirmPassword
    });

    if(!result.success){
      const fieldErrors = {}

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if(field) {
          fieldErrors[field]= issue.message;
        }
      });

      setErrors(fieldErrors);
      return false
    }

    setErrors({});
    return true;
  }

  const handleSignup = async () => {
    if (!validateForm()) {
      return;
    }
    try {
      const user = await axios.post(
        "http://10.208.101.55:8090/api/v1/auth/signup",
        { email, password, confirmPassword },
      );

      if (user.data.success) {
        console.log("user signup successfully");
        navigation.navigate("login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/form_img/background.png")}
        style={{ width: "100%", height: 800, position: "absolute" }}
        resizeMode="cover"
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          width: "100%",
          position: "absolute",
        }}
      >
        <Animated.Image
          entering={FadeInUp.delay(200).duration(500).springify()}
          source={require("../../assets/images/form_img/light.png")}
          style={{ width: 100, height: 250 }}
        />
        <Animated.Image
          entering={FadeInUp.delay(400).duration(500).springify()}
          source={require("../../assets/images/form_img/light.png")}
          style={{ width: 60, height: 150 }}
        />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form_container}>
            <View style={{ alignItems: "center" }}>
              <Animated.Text
                entering={FadeInUp.delay(400).duration(500).springify()}
                style={{ fontSize: 36, fontWeight: "600", color: "white" }}
              >
                Sign up
              </Animated.Text>
            </View>

            <View style={{ paddingVertical: 100, marginHorizontal: 20 }}>
              <Animated.View
                entering={FadeInDown.delay(200).duration(1000).springify()}
                style={styles.inputbox_container}
              >
                <TextInput
                  placeholder="Enter your email"
                  placeholderTextColor={"rgb(124, 114, 109)"}
                  style={styles.inputbox}
                  value={email}
                  onChangeText={setEmail}
                />
                {errors.email && (
                  <Text style={{ color: "red", paddingHorizontal:12 }} >{errors.email}</Text>
                )}
              </Animated.View>

              <Animated.View
                entering={FadeInDown.delay(400).duration(1000).springify()}
                style={styles.inputbox_container}
              >
                <TextInput
                  placeholder="Enter Password"
                  placeholderTextColor={"rgb(124, 114, 109)"}
                  style={styles.inputbox}
                  secureTextEntry={true}
                  value={password}
                  onChangeText={setPassword}
                />
                {errors.password && (
                  <Text style={{ color: "red", paddingHorizontal:12  }}>{errors.password}</Text>
                )}
              </Animated.View>

              <Animated.View
                entering={FadeInDown.delay(600).duration(1000).springify()}
                style={styles.inputbox_container}
              >
                <TextInput
                  placeholder="Confirm Password"
                  placeholderTextColor={"rgb(124, 114, 109)"}
                  style={styles.inputbox}
                  secureTextEntry={true}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                {errors.confirmPassword && (
                  <Text style={{ color: "red", paddingHorizontal:12  }}>{errors.confirmPassword}</Text>
                )}
              </Animated.View>
              <Animated.View
                entering={FadeInDown.delay(800).duration(1000).springify()}
                style={{ marginVertical: 10 }}
              >
                <TouchableOpacity style={styles.btn} onPress={handleSignup}>
                  <Text style={{ color: "white", fontSize: 20 }}>SignUp</Text>
                </TouchableOpacity>
              </Animated.View>

              <Animated.View
                entering={FadeInDown.delay(1000).duration(1000).springify()}
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  paddingTop: 20,
                }}
              >
                <Text>Already have an account? </Text>
                <TouchableOpacity onPress={() => router.push("/login")}>
                  <Text style={{ color: "rgba(16, 118, 219, 0.47)" }}>
                    Login
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // height: "100%",
    width: "100%",
  },
  form_container: {
    width: "100%",
    paddingTop: 280,
    paddingBottom: 30,
    gap: 15,
  },
  inputbox_container: {
    backgroundColor: "#dfdfdf",
    opacity: 0.4,
    borderRadius: 10,
    marginVertical: 10,
  },
  inputbox: {
    width: "100%",
    padding: 12,
  },
  btn: {
    backgroundColor: "rgba(16, 118, 219, 0.47)",
    padding: 7,
    borderRadius: 10,
    alignItems: "center",
  },
});

export default Signup;
