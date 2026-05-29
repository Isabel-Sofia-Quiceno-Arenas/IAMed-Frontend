import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "../components/CustomButton";

import { styles } from "../styles/globalStyles";

export default function ReminderScreen({ navigation }) {

  const [medicine, setMedicine] = useState("");
  const [hour, setHour] = useState("");

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          Recordatorios médicos
        </Text>

        <Text style={styles.subtitle}>
          Programa tus medicamentos
        </Text>

        <TextInput
          placeholder="💊 Medicamento"
          style={styles.input}
          value={medicine}
          onChangeText={setMedicine}
        />

        <TextInput
          placeholder="🕒 Hora"
          style={styles.input}
          value={hour}
          onChangeText={setHour}
        />

        <CustomButton
          title="Guardar recordatorio"
          onPress={() => navigation.navigate("Home")}
        />

      </ScrollView>

    </SafeAreaView>
  );
}