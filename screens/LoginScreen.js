import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
} from "react-native";

import { styles } from "../styles/globalStyles";

const API_URL = "http://192.168.1.34:3000";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    console.log("1️⃣ BOTÓN LOGIN PRESIONADO");

    if (!email || !password) {

      Alert.alert(
        "Error",
        "Completa todos los campos"
      );

      return;

    }

    try {

      console.log("2️⃣ ENVIANDO PETICIÓN...");

      const response = await fetch(
        `${API_URL}/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      console.log("3️⃣ RESPUESTA RECIBIDA");

      const data = await response.json();

      console.log("4️⃣ DATA:", data);

      if (data.success) {

        Alert.alert(
          "Bienvenido",
          data.name || "Usuario"
        );

        navigation.navigate(
          "Home",
          {
            user: {
              id: data.id,
              name: data.name,
              email: data.email,
            },
          }
        );

      }

      else {

        Alert.alert(
          "Error",
          data.error || "Error al iniciar sesión"
        );

      }

    } catch (error) {

      console.log("💥 ERROR FETCH:", error);

      Alert.alert(
        "Error",
        "No se pudo conectar al servidor"
      );

    }
  };

  return (

    <View
      style={[
        styles.container,
        {
          justifyContent: "center",
        },
      ]}
    >

      <Text style={styles.title}>
        Bienvenido
      </Text>

      <Text style={styles.subtitle}>
        Inicia sesión para continuar
      </Text>

      <TextInput
        placeholder="Correo"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: "#14B8A6",
          padding: 18,
          borderRadius: 18,
          marginTop: 20,
          alignItems: "center",
        }}
      >

        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 17,
          }}
        >
          Entrar
        </Text>

      </TouchableOpacity>

      <Text
        style={{
          marginTop: 15,
          textAlign: "center",
          color: "#2e7d32",
        }}
        onPress={() =>
          navigation.navigate("Register")
        }
      >
        ¿No tienes cuenta? Crear cuenta
      </Text>

    </View>
  );
}