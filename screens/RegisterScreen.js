import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Alert,
} from "react-native";

import CustomButton from "../components/CustomButton";
import { styles } from "../styles/globalStyles";


const API_URL = "http://192.168.1.34:3000";

export default function RegisterScreen({ navigation }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {

    
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    
    if (password !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden");
      return;
    }

    try {

      const response = await fetch(
        `${API_URL}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      
      if (response.ok) {

        Alert.alert(
          "Éxito",
          "Cuenta creada correctamente"
        );

        navigation.navigate("Login");

      } 
      
      
      else {

        Alert.alert(
          "Error",
          data.error || "Error al registrar usuario"
        );

      }

    } catch (error) {

      console.log("ERROR REGISTER:", error);

      Alert.alert(
        "Error",
        "No se pudo conectar con el servidor"
      );

    }
  };

  return (

    <View
      style={[
        styles.container,
        { justifyContent: "center" },
      ]}
    >

      <Text style={styles.title}>
        Crear cuenta
      </Text>

      <Text style={styles.subtitle}>
        Regístrate para continuar
      </Text>

      <TextInput
        placeholder="Nombre"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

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

      <TextInput
        placeholder="Confirmar contraseña"
        secureTextEntry
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <CustomButton
        title="Registrarse"
        onPress={handleRegister}
      />

      <Text
        style={{
          marginTop: 15,
          textAlign: "center",
          color: "#2e7d32",
        }}
        onPress={() => navigation.goBack()}
      >
        ¿Ya tienes cuenta? Inicia sesión
      </Text>

    </View>
  );
}