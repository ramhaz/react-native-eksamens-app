// src/screens/InformationScreen.tsx
import React from "react";
import {  Text, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function InformationScreen() {
  return (
    <SafeAreaView style={{ flex: 2, padding: 16, alignContent: 'center', backgroundColor: "white", alignItems:'center' }}>
      <Text style={{ fontWeight: "bold", fontSize: 18 }}>Information</Text>
      <Text style={{alignContent: 'center', alignItems:'center'}}>
        show mroe detailes about my itemmm
      </Text>
    </SafeAreaView>
  );
}