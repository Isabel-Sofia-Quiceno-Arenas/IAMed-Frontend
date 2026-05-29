import React, { useEffect, useState } from "react";

import {
  Text,
  View,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import Card from "../components/Card";
import CustomButton from "../components/CustomButton";

import { styles } from "../styles/globalStyles";

import { SafeAreaView } from "react-native-safe-area-context";

export default function PlanScreen({ navigation, route }) {

  const { nivel, symptoms } = route.params || {};

  const [loading, setLoading] = useState(true);

  const [tips, setTips] = useState([]);

  // API externa
  const getHealthTips = async () => {

    try {

      const response = await fetch(
        "https://dummyjson.com/posts"
      );

      const data = await response.json();

      // Solo tomamos algunos datos
      setTips(data.posts.slice(0, 3));

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    getHealthTips();
  }, []);

  // Recomendaciones dinámicas
  const cuidados = [];

  if (symptoms?.fiebre) {
    cuidados.push("🌡️ Mantener hidratación constante");
    cuidados.push("🛌 Reposo recomendado");
    cuidados.push("🧊 Controlar la temperatura corporal");
  }

  if (symptoms?.tos) {
    cuidados.push("😷 Evitar cambios bruscos de temperatura");
    cuidados.push("🍯 Consumir bebidas tibias");
  }

  if (symptoms?.garganta) {
    cuidados.push("🍵 Consumir líquidos tibios");
    cuidados.push("🚫 Evitar bebidas muy frías");
  }

  if (symptoms?.cansancio) {
    cuidados.push("😴 Dormir mínimo 8 horas");
    cuidados.push("⚡ Reducir actividad física intensa");
  }

  if (symptoms?.dolorCabeza) {
    cuidados.push("💊 Evitar estrés y descansar");
    cuidados.push("💧 Mantener buena hidratación");
  }

  if (symptoms?.respiracion) {
    cuidados.push("🚨 Buscar atención médica si empeora");
    cuidados.push("🫁 Evitar esfuerzos físicos");
  }

  if (symptoms?.nauseas) {
    cuidados.push("🥗 Consumir alimentos suaves");
    cuidados.push("🚰 Tomar agua en pequeñas cantidades");
  }

  if (symptoms?.dolorMuscular) {
    cuidados.push("🧘 Realizar estiramientos suaves");
    cuidados.push("🛌 Descansar adecuadamente");
  }

  if (symptoms?.otro) {
    cuidados.push("📋 Monitorear el síntoma adicional registrado");
  }

  let colorNivel = "#16A34A";

  if (nivel === "moderado") {
    colorNivel = "#D97706";
  }

  if (nivel === "alto") {
    colorNivel = "#DC2626";
  }

  if (loading) {

    return (
      <View
        style={[
          styles.container,
          {
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >

        <ActivityIndicator
          size="large"
          color={colorNivel}
        />

        <Text style={{ marginTop: 10 }}>
          Generando plan médico personalizado...
        </Text>

      </View>
    );
  }

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          Plan de cuidado
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colorNivel,
              fontWeight: "bold",
              fontSize: 17,
              marginTop: 10,
            },
          ]}
        >
          Nivel detectado:
          {" "}
          {nivel?.toUpperCase()}
        </Text>

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 20,
              marginBottom: 15,
            }}
          >
            Recomendaciones médicas
          </Text>

          {cuidados.length > 0 ? (

            cuidados.map((item, index) => (

              <Text
                key={index}
                style={{
                  marginBottom: 12,
                  fontSize: 16,
                  lineHeight: 24,
                }}
              >
                • {item}
              </Text>

            ))

          ) : (

            <Text
              style={{
                fontSize: 16,
              }}
            >
              ✅ Continúa con hábitos saludables.
            </Text>

          )}

        </Card>

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 20,
              marginBottom: 15,
            }}
          >
            Información médica actualizada
          </Text>

          {tips.map((tip) => (

            <View
              key={tip.id}
              style={{
                marginBottom: 18,
                paddingBottom: 12,
                borderBottomWidth: 1,
                borderBottomColor: "#E2E8F0",
              }}
            >

              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 16,
                  marginBottom: 8,
                  color: "#0F172A",
                }}
              >
                🩺 Recomendación médica
              </Text>

              <Text
                style={{
                  color: "#475569",
                  lineHeight: 22,
                }}
              >

                {nivel === "alto"
                  ? "Se recomienda atención médica prioritaria, mantener reposo e hidratación constante y monitorear síntomas respiratorios."
                  : nivel === "moderado"
                  ? "Monitorear síntomas y mantener cuidados preventivos durante los próximos días."
                  : "Mantener hábitos saludables ayuda a prevenir enfermedades y fortalecer el sistema inmunológico."}

              </Text>

            </View>

          ))}

        </Card>

        <CustomButton
          title="Volver al inicio"
          onPress={() => navigation.navigate("Home")}
        />

      </ScrollView>

    </SafeAreaView>
  );
}