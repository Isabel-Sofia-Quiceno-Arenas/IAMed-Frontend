import React from "react";

import {
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { styles } from "../styles/globalStyles";

import CustomButton from "../components/CustomButton";

export default function AlertScreen({

  navigation,
  route,

}) {

  const {

    nivel,
    symptoms,
    otroSintoma,
    user,

  } = route.params;

  let emoji = "✅";
  let titulo = "Estado estable";
  let color = "#16A34A";

  let mensaje =
    "No se detectan síntomas de alto riesgo. Continúa monitoreando tu salud.";

  

  if (nivel === "moderado") {

    emoji = "⚠️";

    titulo = "Alerta moderada";

    color = "#D97706";

    mensaje =
      "Se detectaron síntomas que requieren monitoreo y cuidados preventivos.";

  }

  

  if (nivel === "alto") {

    emoji = "🚨";

    titulo = "Alerta médica alta";

    color = "#DC2626";

    mensaje =
      "Se detectaron síntomas de riesgo que podrían requerir atención médica.";

  }

  

  const sintomasActivos = [];

  if (symptoms.fiebre)
    sintomasActivos.push("🌡️ Fiebre");

  if (symptoms.tos)
    sintomasActivos.push("😷 Tos");

  if (symptoms.dolorCabeza)
    sintomasActivos.push("🤕 Dolor de cabeza");

  if (symptoms.cansancio)
    sintomasActivos.push("😴 Cansancio");

  if (symptoms.dolorMuscular)
    sintomasActivos.push("💪 Dolor muscular");

  if (symptoms.respiracion)
    sintomasActivos.push("🫁 Dificultad para respirar");

  if (symptoms.garganta)
    sintomasActivos.push("😖 Dolor de garganta");

  if (symptoms.nauseas)
    sintomasActivos.push("🤢 Náuseas");

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <View
        style={[
          styles.container,
          {
            justifyContent: "center",
            padding: 20,
          },
        ]}
      >

        <Text
          style={{
            fontSize: 65,
            textAlign: "center",
          }}
        >
          {emoji}
        </Text>

        <Text
          style={[
            styles.title,
            {
              textAlign: "center",
              color: color,
              marginTop: 10,
            },
          ]}
        >
          {titulo}
        </Text>

        <View
          style={[
            styles.card,
            {
              marginTop: 25,
            },
          ]}
        >

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 18,
              marginBottom: 12,
            }}
          >
            Resultado del análisis
          </Text>

          <Text
            style={{
              color: "#475569",
              lineHeight: 24,
            }}
          >
            {mensaje}
          </Text>

        </View>

        <View
          style={[
            styles.card,
            {
              marginTop: 15,
            },
          ]}
        >

          <Text
            style={{
              fontWeight: "bold",
              marginBottom: 10,
            }}
          >
            Síntomas detectados:
          </Text>

          {sintomasActivos.length > 0 ? (

            sintomasActivos.map((item, index) => (

              <Text
                key={index}
                style={{
                  marginBottom: 5,
                }}
              >
                • {item}
              </Text>

            ))

          ) : (

            <Text>
              No se detectaron síntomas importantes.
            </Text>

          )}

          {otroSintoma ? (

            <View
              style={{
                marginTop: 15,
              }}
            >

              <Text
                style={{
                  fontWeight: "bold",
                }}
              >
                Otro síntoma registrado:
              </Text>

              <Text
                style={{
                  marginTop: 5,
                  color: "#475569",
                }}
              >
                {otroSintoma}
              </Text>

            </View>

          ) : null}

        </View>

        <CustomButton
          title="Ver plan de cuidado"
          onPress={() =>
            navigation.navigate(
              "Plan",
              {
                nivel,
                symptoms,
                otroSintoma,
                user,
              }
            )
          }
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

      </View>

    </SafeAreaView>
  );
}