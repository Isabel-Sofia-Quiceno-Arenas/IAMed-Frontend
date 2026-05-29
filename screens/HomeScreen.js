import React, { useEffect, useState } from "react";

import {
  Text,
  ScrollView,
} from "react-native";

import CustomButton from "../components/CustomButton";
import Card from "../components/Card";
import { styles } from "../styles/globalStyles";
import { SafeAreaView } from "react-native-safe-area-context";

const API_URL = "http://192.168.1.34:3000";

export default function HomeScreen({

  navigation,
  route,

}) {

  const user = route.params?.user || {};

  console.log("HOME USER:", user);

  const [history, setHistory] = useState([]);

  useEffect(() => {

    if (user?.id) {

      loadHistory();

    }

  }, []);

  const loadHistory = async () => {

    try {

      console.log("USER ID:", user?.id);

      const response = await fetch(
        `${API_URL}/history/${user?.id}`
      );

      const data = await response.json();

      console.log("HISTORY DATA:", data);

      if (data.success) {

        setHistory(data.data);

      }

    } catch (error) {

      console.log("ERROR HISTORY:", error);

    }
  };

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        {/* HEADER */}

        <Text
          style={[
            styles.title,
            {
              fontSize: 30,
            },
          ]}
        >

          Hola, {user?.name || "Usuario"} 👋

        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              marginTop: 5,
              marginBottom: 15,
            },
          ]}
        >
          Bienvenida a tu asistente inteligente de salud
        </Text>

        {/* ESTADO */}

        <Card>

          <Text
            style={{
              fontSize: 22,
              fontWeight: "bold",
            }}
          >
            Estado actual
          </Text>

          <Text
            style={{
              marginTop: 12,

              color:
                history.length > 0 &&
                history[0]?.nivel === "alto"
                  ? "#DC2626"
                  : history.length > 0 &&
                    history[0]?.nivel === "moderado"
                  ? "#F59E0B"
                  : "#16A34A",

              fontWeight: "bold",
              fontSize: 18,
            }}
          >

            {history.length > 0
              ? `⚠️ Riesgo ${history[0]?.nivel}`
              : "✅ Salud estable"}

          </Text>

          <Text
            style={{
              marginTop: 10,
              color: "#475569",
              lineHeight: 22,
              fontSize: 15,
            }}
          >

            {history.length > 0
              ? "Última evaluación médica registrada."
              : "No se han detectado alertas médicas graves recientemente."}

          </Text>

        </Card>

        {/* ACCIONES */}

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 22,
              marginBottom: 15,
            }}
          >
            Acciones rápidas
          </Text>

          <CustomButton
            title="🩺 Registrar síntomas"
            onPress={() =>
              navigation.navigate(
                "Symptom",
                { user }
              )
            }
          />

          <CustomButton
            title="📋 Ver plan de cuidado"
            color="#16A34A"
            onPress={() =>
              navigation.navigate(
                "Plan",
                { user }
              )
            }
          />

          <CustomButton
            title="💧 Seguimiento de hábitos"
            color="#0EA5E9"
            onPress={() =>
              navigation.navigate("Habits")
            }
          />

          <CustomButton
            title="💊 Recordatorios médicos"
            color="#8B5CF6"
            onPress={() =>
              navigation.navigate("Reminder")
            }
          />

          <CustomButton
            title="📈 Historial médico"
            color="#F59E0B"
            onPress={() =>
              navigation.navigate(
                "History",
                { user }
              )
            }
          />

          <CustomButton
            title="👤 Ver perfil"
            color="#14B8A6"
            onPress={() =>
              navigation.navigate(
                "Profile",
                { user }
              )
            }
          />

        </Card>

        {/* HISTORIAL */}

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 22,
              marginBottom: 15,
            }}
          >
            Historial reciente
          </Text>

          {history.length === 0 ? (

            <Text>
              No hay registros médicos todavía
            </Text>

          ) : (

            history.slice(0, 3).map((item, index) => (

              <Text
                key={index}
                style={{
                  marginBottom: 12,
                  lineHeight: 22,
                }}
              >

                • 📋 Riesgo {item.nivel} |{" "}
                {new Date(
                  item.created_at
                ).toLocaleDateString()}

              </Text>

            ))

          )}

        </Card>

        {/* HÁBITOS */}

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 22,
              marginBottom: 15,
            }}
          >
            Seguimiento diario
          </Text>

          <Text style={{ marginBottom: 10 }}>
            💧 Hidratación: 6/8 vasos
          </Text>

          <Text style={{ marginBottom: 10 }}>
            😴 Sueño: 7 horas
          </Text>

          <Text style={{ marginBottom: 10 }}>
            🏃 Actividad física: 25 min
          </Text>

          <Text>
            💊 Medicamentos tomados: Sí
          </Text>

        </Card>

        {/* CONSEJOS */}

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 22,
              marginBottom: 15,
            }}
          >
            Consejos saludables
          </Text>

          <Text style={{ marginBottom: 10 }}>
            💧 Mantente hidratada
          </Text>

          <Text style={{ marginBottom: 10 }}>
            🥗 Lleva una alimentación balanceada
          </Text>

          <Text style={{ marginBottom: 10 }}>
            😴 Duerme mínimo 8 horas
          </Text>

          <Text style={{ marginBottom: 10 }}>
            🚶 Realiza actividad física diariamente
          </Text>

          <Text>
            🩺 Realiza chequeos médicos periódicamente
          </Text>

        </Card>

        {/* ALERTA */}

        <Card>

          <Text
            style={{
              fontWeight: "bold",
              fontSize: 20,
              marginBottom: 10,
              color: "#DC2626",
            }}
          >
            ⚠️ Recordatorio importante
          </Text>

          <Text
            style={{
              lineHeight: 22,
              color: "#475569",
            }}
          >
            Recuerda registrar tus síntomas diariamente para mejorar la precisión del monitoreo médico.
          </Text>

        </Card>

        {/* CERRAR SESIÓN */}

        <CustomButton
          title="Cerrar sesión"
          color="#64748B"
          onPress={() =>
            navigation.replace("Welcome")
          }
        />

      </ScrollView>

    </SafeAreaView>
  );
}