// src/screens/AddItemsScreen.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useItems } from "../hooks/useItems";
import { router } from "expo-router";
import { useAuth } from "../hooks/useAuth";


export default function AddItemScreen() {
  const { addItem } = useItems();

  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [sellerEmail, setSellerEmail] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [pictureUrl, setPictureUrl] = useState("");

  async function handleSave() {
    const numericPrice = Number(price) || 0;
    


    await addItem({
      description,
      price: numericPrice,
      sellerEmail,
      sellerPhone,
      pictureUrl,
    });

    router.back(); // go back to list
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16, gap: 8, backgroundColor: "white" }}>
      <Text>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
      />

      <Text>Price</Text>
      <TextInput
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
      />

      <Text>Seller email</Text>
      <TextInput
        value={sellerEmail}
        onChangeText={setSellerEmail}
        style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
      />

      <Text>Seller phone</Text>
      <TextInput
        value={sellerPhone}
        onChangeText={setSellerPhone}
        style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
      />

      <Text>Picture URL</Text>
      <TextInput
        value={pictureUrl}
        onChangeText={setPictureUrl}
        style={{ borderWidth: 1, padding: 8, borderRadius: 6 }}
      />

      <Button title="Save" onPress={handleSave} />

    </SafeAreaView>
    
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  }});