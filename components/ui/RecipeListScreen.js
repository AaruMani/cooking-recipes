import { FlatList, View } from "react-native";
import { recipes } from "../../app/data";
import RecipeCard from "../RecipeCard";

export default function RecipeListScreen({ navigation }) {
  return (
    <View>
      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecipeCard
            recipe={item}
            onPress={() =>
              navigation.navigate("RecipeDetail", { recipe: item })
            }
          />
        )}
      />
    </View>
  );
}