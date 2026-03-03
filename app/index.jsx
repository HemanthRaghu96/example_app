import { Image, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import Logo from "../assets/icon.png";
const Home = () => {
  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.img} />
      <Text>Home</Text>
      <Link href="/login">Login page</Link>
      <Link href="/register">Register page</Link>
      <Link href="/profile">Dashboard</Link>

    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  img: {
    width: 100,
    height: 100,
  },
});
