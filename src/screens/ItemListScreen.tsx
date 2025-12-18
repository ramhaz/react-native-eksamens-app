// src/screens/ItemListScreen.tsx
import React from "react";
import {
  View,
  Text,
  FlatList,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useItems } from "../hooks/useItems";
import { useAuth } from "../hooks/useAuth";
import { router } from "expo-router";

export default function ItemListScreen() {
  const { items, loading, error, removeItem, reload } = useItems();
    const { logout, user } = useAuth();

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.errorText}>{error}</Text>
        <Button title="Retry" onPress={reload} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
      <Text style={styles.userText}>Logged in as {user?.email}</Text>
      <Button title="Logout" onPress={logout} />

      <Button title="information page" onPress={() =>router.push("/info")}/>
      <Button title="Add new item" onPress={() => router.push("/add")} />
      <Button title="Reload" onPress={reload} />

        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.text}>Id: {item.id}</Text>
              <Text style={styles.text}>Description: {item.description}</Text>
              <Text style={styles.text}>Price: {item.price} DKK</Text>
              <Text style={styles.text}>Seller email: {item.sellerEmail}</Text>
              <Text style={styles.text}>Seller phone: {item.sellerPhone}</Text>
              <Text style={styles.text}>Time: {item.time}</Text>
              <Text style={styles.text}>Picture URL: {item.pictureUrl}</Text>

              <Button title="Delete item" onPress={() => removeItem(item.id)} />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  listContent: {
    paddingVertical: 12,
    paddingHorizontal: 14
  },
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginVertical: 6,
    backgroundColor: "white",
  },
  text: {
    color: "black",
  },
  errorText: {
    color: "black",
    marginBottom: 8,
  },
  userText: {
  color: "black",
  marginBottom: 8,
},
});