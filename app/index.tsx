// app/index.tsx
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../src/hooks/useAuth";
import LoginScreen from "../src/screens/LoginScreen";
import ItemListScreen from "../src/screens/ItemListScreen";
import InformationScreen from "@/src/screens/InformationScreen";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }
  if (!user) {

    return <LoginScreen />;
  }
  return <ItemListScreen />;

}