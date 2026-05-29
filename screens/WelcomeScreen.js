import React from "react";
import { View, Text } from "react-native";
import CustomButton from "../components/CustomButton";
import { styles, colors } from "../styles/globalStyles";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={[styles.center, { paddingHorizontal: 30 }]}>
      
      {}
      <Text style={{ fontSize: 60, marginBottom: 20 }}>🏥</Text>

      {}
      <Text style={[styles.title, { fontSize: 34 }]}>
        IAMED
      </Text>

      {}
      <Text
        style={[
          styles.subtitle,
          { textAlign: "center", marginTop: 10, maxWidth: 250 }
        ]}
      >
        Monitorea tu salud y recibe orientación de forma fácil
      </Text>

      {}
      <View style={{ marginTop: 40 }}>
        <CustomButton
          title="Comenzar"
          color={colors.secondary}
          onPress={() => navigation.navigate("Login")}
        />
      </View>

      {}
      <Text style={{ marginTop: 30, color: "#999", fontSize: 12 }}>
        Tu bienestar es nuestra prioridad
      </Text>

    </View>
  );
}