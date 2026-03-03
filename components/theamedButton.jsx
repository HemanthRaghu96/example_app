import { Pressable, StyleSheet } from "react-native";

const TheamedButton = ({style, ...props}) => {
  return <Pressable style={[styles.base, style]} {...props} />;
};

export default TheamedButton;

const styles = StyleSheet.create({
  base: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: "red",
  },
});
