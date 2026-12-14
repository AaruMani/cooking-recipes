import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function RecipeCard({ recipe, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: recipe.image }} style={styles.image} />
      <Text style={styles.title}>{recipe.title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3
  },
  image: {
    height: 150,
    width: "100%"
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    padding: 10
  }
});