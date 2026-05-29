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

export default function HabitsScreen({ navigation }) {

  const [water, setWater] = useState("");
  const [sleep, setSleep] = useState("");
  const [exercise, setExercise] = useState("");

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          Seguimiento de hábitos
        </Text>

        <Text style={styles.subtitle}>
          Registra tus hábitos diarios
        </Text>

        <TextInput
          placeholder="💧 Vasos de agua"
          style={styles.input}
          value={water}
          onChangeText={setWater}
          keyboardType="numeric"
        />

        <TextInput
          placeholder="😴 Horas de sueño"
          style={styles.input}
          value={sleep}
          onChangeText={setSleep}
          keyboardType="numeric"
        />

        <TextInput
          placeholder="🏃 Minutos de ejercicio"
          style={styles.input}
          value={exercise}
          onChangeText={setExercise}
          keyboardType="numeric"
        />

        <CustomButton
          title="Guardar hábitos"
          onPress={() => navigation.navigate("Home")}
        />

      </ScrollView>

    </SafeAreaView>
  );
}