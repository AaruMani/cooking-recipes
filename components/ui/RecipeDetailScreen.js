import { ScrollView, StyleSheet, Text } from "react-native";
import { WebView } from "react-native-webview";

export default function RecipeDetailScreen({ route }) {
  const { recipe } = route.params;

  return (
    <ScrollView style={styles.container}>
      <WebView
        source={{ uri: "https://www.youtube.com/embed/ZCVfRe4giR0?playsinline=1" }}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        startInLoadingState
        style={styles.video}
      />

      <Text style={styles.title}>{recipe.name || recipe.title}</Text>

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
  title: { fontSize: 24, fontWeight: "bold", marginVertical: 10 },
  heading: { fontSize: 18, marginTop: 15, fontWeight: "bold" },
  video: { width: 315, height: 505, alignSelf: "center", marginTop: 10, backgroundColor: "#000" }
});
