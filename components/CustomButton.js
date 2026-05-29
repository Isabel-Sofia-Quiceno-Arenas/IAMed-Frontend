import React from "react";

import {
  TouchableOpacity,
  Text,
} from "react-native";

import {
  styles,
  colors,
} from "../styles/globalStyles";

export default function CustomButton({

  title,
  onPress,
  color,

}) {

  return (

    <TouchableOpacity

      activeOpacity={0.8}

      onPress={() => {

        console.log("BOTON FUNCIONANDO");

        if (onPress) {

          onPress();

        }

      }}

      style={[

        styles.button,

        {
          backgroundColor:
            color || colors.primary,
        },

      ]}
    >

      <Text style={styles.buttonText}>
        {title}
      </Text>

    </TouchableOpacity>

  );
}