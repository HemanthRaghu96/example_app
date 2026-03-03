import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import TheamedButton from "../../components/theamedButton";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    Keyboard.dismiss();
    console.log("Login submit", { email, password });
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TheamedButton onPress={handleSubmit}>
          <Text style={styles.text}>Login</Text>
        </TheamedButton>
      </View>
    </Pressable>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
  text: {
    color: "#f2f2f2",
    textAlign: "center",
  },
});
