import { StatusBar, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Stack } from "expo-router";

const AuthLayout = () => {
  return (
    <>
      <StatusBar value="auto" />
      <Stack screenOptions={{animation:"none"}}>
     
      </Stack>
    </>
  );
};

export default AuthLayout;

const styles = StyleSheet.create({});
