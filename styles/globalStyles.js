import { StyleSheet } from "react-native";

export const colors = {
  primary: "#14B8A6",
  secondary: "#0EA5E9",
  background: "#F1F5F9",
  white: "#FFFFFF",
  text: "#0F172A",
  gray: "#64748B",
  danger: "#EF4444",
};

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: colors.gray,
    lineHeight: 24,
  },

  input: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 18,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    fontSize: 16,

    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  button: {
    padding: 18,
    borderRadius: 18,
    marginTop: 20,
    alignItems: "center",

    shadowColor: "#14B8A6",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 17,
  },

  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 22,
    marginTop: 18,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginTop: 25,
    marginBottom: 10,
  },

});