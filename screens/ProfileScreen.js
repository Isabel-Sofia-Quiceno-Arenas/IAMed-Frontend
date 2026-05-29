import React from "react";

import {
  View,
  Text,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { styles } from "../styles/globalStyles";

import CustomButton from "../components/CustomButton";
import Card from "../components/Card";

export default function ProfileScreen({

  navigation,

}) {

  return (

    <SafeAreaView style={{ flex: 1 }}>

      <ScrollView style={[styles.container, { padding: 20 }]}>

        <Text style={styles.title}>
          Perfil
        </Text>

        <Card>

          <Text style={styles.subtitle}>
            Nombre: Sofía Quiceno
          </Text>

          <Text style={styles.subtitle}>
            Correo: sofiaquiceno@gmail.com
          </Text>

          <Text style={styles.subtitle}>
            Teléfono: 3004567890
          </Text>

          <Text style={styles.subtitle}>
            Ciudad: Medellín
          </Text>

        </Card>

        <Text style={[styles.subtitle, { marginTop: 15 }]}>
          Información médica
        </Text>

        <Card>

          <Text style={styles.subtitle}>
            Tipo de sangre: O+
          </Text>

          <Text style={styles.subtitle}>
            Alergias: Penicilina
          </Text>

          <Text style={styles.subtitle}>
            Medicamentos: Acetaminofén
          </Text>

        </Card>

        <Text style={[styles.subtitle, { marginTop: 15 }]}>
          Contacto de emergencia
        </Text>

        <Card>

          <Text style={styles.subtitle}>
            Madre: Marta Arenas
          </Text>

          <Text style={styles.subtitle}>
            Número: 3117485296
          </Text>

        </Card>

        <View style={{ marginTop: 20 }}>

          <CustomButton
            title="Volver"
            onPress={() => navigation.goBack()}
          />

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}