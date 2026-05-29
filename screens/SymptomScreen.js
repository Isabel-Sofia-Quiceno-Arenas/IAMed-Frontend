import React, { useState } from "react";

import {
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";

import CustomButton from "../components/CustomButton";
import { styles } from "../styles/globalStyles";
import { SafeAreaView } from "react-native-safe-area-context";

const API_URL = "http://192.168.1.34:3000";

export default function SymptomScreen({

  navigation,
  route,

}) {

  const user = route.params?.user || {};

  console.log("USUARIO RECIBIDO:", user);

  const [symptoms, setSymptoms] = useState({
    fiebre: false,
    tos: false,
    dolorCabeza: false,
    cansancio: false,
    dolorMuscular: false,
    respiracion: false,
    garganta: false,
    nauseas: false,
  });

  const [otroSintoma, setOtroSintoma] = useState("");

  const toggleSymptom = (key) => {

    setSymptoms({
      ...symptoms,
      [key]: !symptoms[key],
    });

  };

  const evaluateSymptoms = async () => {

    let nivel = "leve";

    if (
      symptoms.fiebre &&
      symptoms.respiracion
    ) {

      nivel = "alto";

    }

    else if (
      symptoms.fiebre ||
      symptoms.tos ||
      symptoms.garganta ||
      symptoms.dolorCabeza
    ) {

      nivel = "moderado";

    }

    try {

      console.log("USER ID:", user?.id);

      const response = await fetch(
        `${API_URL}/symptoms`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            user_id: Number(user?.id),

            fiebre: symptoms.fiebre,
            tos: symptoms.tos,
            dolorCabeza: symptoms.dolorCabeza,
            cansancio: symptoms.cansancio,
            dolorMuscular: symptoms.dolorMuscular,
            respiracion: symptoms.respiracion,
            garganta: symptoms.garganta,
            nauseas: symptoms.nauseas,

            otroSintoma,
            nivel,

          }),
        }
      );

      const data = await response.json();

      console.log("SYMPTOMS RESPONSE:", data);

      if (data.success) {

        Alert.alert(
          "Evaluación completada",
          `Riesgo ${nivel}`
        );

        navigation.navigate(
          "Alert",
          {
            nivel,
            symptoms,
            otroSintoma,
            user,
          }
        );

      } else {

        Alert.alert(
          "Error",
          data.error || "No se pudo guardar"
        );

      }

    } catch (error) {

      console.log("ERROR SYMPTOMS:", error);

      Alert.alert(
        "Error",
        "No se pudo conectar con el servidor"
      );

    }
  };

  const symptomList = [

    {
      key: "fiebre",
      label: "🌡️ Fiebre",
    },

    {
      key: "tos",
      label: "😷 Tos",
    },

    {
      key: "dolorCabeza",
      label: "🤕 Dolor de cabeza",
    },

    {
      key: "cansancio",
      label: "😴 Cansancio",
    },

    {
      key: "dolorMuscular",
      label: "💪 Dolor muscular",
    },

    {
      key: "respiracion",
      label: "🫁 Dificultad para respirar",
    },

    {
      key: "garganta",
      label: "😖 Dolor de garganta",
    },

    {
      key: "nauseas",
      label: "🤢 Náuseas",
    },

  ];

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          Evaluación médica
        </Text>

        <Text style={styles.subtitle}>
          Selecciona los síntomas que presentas
        </Text>

        {symptomList.map((item) => (

          <TouchableOpacity
            key={item.key}
            style={styles.card}
            onPress={() =>
              toggleSymptom(item.key)
            }
          >

            <Text
              style={{
                fontSize: 16,
              }}
            >
              {item.label}
            </Text>

            <Text
              style={{
                marginTop: 8,
                fontWeight: "bold",

                color:
                  symptoms[item.key]
                    ? "#DC2626"
                    : "#16A34A",
              }}
            >

              {symptoms[item.key]
                ? "Sí"
                : "No"}

            </Text>

          </TouchableOpacity>

        ))}

        <Text
          style={[
            styles.subtitle,
            {
              marginTop: 20,
            },
          ]}
        >
          Otro síntoma (opcional)
        </Text>

        <TextInput
          placeholder="Describe otro síntoma..."
          value={otroSintoma}
          onChangeText={setOtroSintoma}
          style={styles.input}
        />

        <CustomButton
          title="Evaluar síntomas"
          onPress={evaluateSymptoms}
        />

        <CustomButton
          title="Volver al inicio"
          color="#64748B"
          onPress={() =>
            navigation.navigate(
              "Home",
              { user }
            )
          }
        />

      </ScrollView>

    </SafeAreaView>
  );
}