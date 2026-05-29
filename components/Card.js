import { View } from "react-native";
import { styles } from "../styles/globalStyles";

export default function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}
