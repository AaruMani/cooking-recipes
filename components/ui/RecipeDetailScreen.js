import { Image, ScrollView, StyleSheet, Text } from "react-native";

export default function RecipeDetailScreen({ route }) {
  const { recipe } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.image} />

      <Text style={styles.title}>{recipe.title}</Text>

      <Text style={styles.heading}>Ingredients</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index}>• {item}</Text>
      ))}

      <Text style={styles.heading}>Steps</Text>
      {recipe.steps.map((step, index) => (
        <Text key={index}>{index + 1}. {step}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  image: { width: "100%", height: 200, borderRadius: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginVertical: 10 },
  heading: { fontSize: 18, marginTop: 15, fontWeight: "bold" }
});