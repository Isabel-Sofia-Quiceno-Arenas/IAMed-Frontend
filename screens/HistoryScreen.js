import React, { useState, useCallback } from "react";

import {
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useFocusEffect } from "@react-navigation/native";

import Card from "../components/Card";

import { styles } from "../styles/globalStyles";

const API_URL = "http://192.168.1.34:3000";

export default function HistoryScreen({

  navigation,
  route,

}) {

  const user = route.params?.user;

  const [history, setHistory] = useState([]);

  useFocusEffect(
    useCallback(() => {
      fetchHistory();
    }, [])
  );

  const fetchHistory = async () => {

    try {

      const response = await fetch(
        `${API_URL}/history/${user?.id}`
      );

      const data = await response.json();

      console.log("HISTORY:", data);

      if (data.success) {

        setHistory(data.data);

      }

    } catch (error) {

      console.log("ERROR HISTORY:", error);

    }
  };

  const formatDate = (dateString) => {

    const date = new Date(dateString);

    date.setHours(date.getHours() - 5);

    return date.toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long",
    });
  };

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={styles.container}>

        <Text style={styles.title}>
          Historial médico
        </Text>

        {history.length === 0 ? (

          <Card>

            <Text>
              No hay registros todavía
            </Text>

          </Card>

        ) : (

          history.map((item, index) => (

            <Card key={index}>

              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 18,
                }}
              >
                {formatDate(item.created_at)}
              </Text>

              <Text
                style={{
                  marginTop: 8,
                  fontSize: 16,
                }}
              >
                Riesgo {item.nivel}
              </Text>

            </Card>

          ))

        )}

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Home", { user })
          }
          style={{
            backgroundColor: "#14B8A6",
            padding: 18,
            borderRadius: 18,
            marginTop: 20,
            marginBottom: 40,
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
            ← Volver
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
}