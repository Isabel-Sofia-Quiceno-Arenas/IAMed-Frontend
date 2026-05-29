import React from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import PlanScreen from "../screens/PlanScreen";
import SymptomScreen from "../screens/SymptomScreen";
import AlertScreen from "../screens/AlertScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ProfileScreen from "../screens/ProfileScreen";
import HabitsScreen from "../screens/HabitsScreen";
import ReminderScreen from "../screens/ReminderScreen";
import HistoryScreen from "../screens/HistoryScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* BIENVENIDA */}
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
      />

      {/* LOGIN */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      {/* REGISTRO */}
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

      {/* HOME */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      {/* PERFIL */}
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />

      {/* SÍNTOMAS */}
      <Stack.Screen
        name="Symptom"
        component={SymptomScreen}
      />

      {/* ALERTAS */}
      <Stack.Screen
        name="Alert"
        component={AlertScreen}
      />

      {/* PLAN DE CUIDADO */}
      <Stack.Screen
        name="Plan"
        component={PlanScreen}
      />

      {/* HÁBITOS */}
      <Stack.Screen
        name="Habits"
        component={HabitsScreen}
      />

      {/* RECORDATORIOS */}
      <Stack.Screen
        name="Reminder"
        component={ReminderScreen}
      />

      {/* HISTORIAL */}
      <Stack.Screen
        name="History"
        component={HistoryScreen}
      />

    </Stack.Navigator>

  );
}