import React, { useState } from "react";
import { View, Text, Image, Button, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function HomeScreen() {
  const [showWebView, setShowWebView] = useState(false);
  const githubUrl = "https://github.com/KaiqueSilva32"; // 🔁 troque pelo seu GitHub

  return (
    <View style={styles.container}>
      {showWebView ? (
        <WebView source={{ uri: githubUrl }} style={{ flex: 1, width: "100%" }} />
      ) : (
        <>
          <Image
            source={{ uri: "https://github.com/KaiqueSilva32.png" }} // 🔁 sua foto
            style={styles.image}
          />

          <Text style={styles.nome}>Kaique Silva</Text>

          <Button title="Abrir meu GitHub" onPress={() => setShowWebView(true)} />

          <TouchableOpacity style={styles.botaoTouch}>
            <Text style={styles.textoBotao}>Eu sou um TouchableOpacity</Text>
          </TouchableOpacity>

          <Pressable
            style={({ pressed }) => [
              styles.pressable,
              { backgroundColor: pressed ? "#ffa" : "#0af" },
            ]}
            onPress={() => alert("Você pressionou o Pressable!")}
          >
            <Text style={styles.textoPressable}>Pressione aqui</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
  },
  botaoTouch: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
  },
  pressable: {
    marginTop: 20,
    padding: 10,
    borderRadius: 10,
  },
  textoPressable: {
    color: "#fff",
    fontSize: 16,
  },
});
