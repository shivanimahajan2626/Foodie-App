import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  Button,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const categories = [
  'Pizza',
  'Burger',
  'Pasta',
  'Dessert',
  'Salad',
  'Drinks',
  'Indian',
  'Chinese',
  'Mexican',
  'Breakfast',
  'My Food',
];

const initialRecipes = [
  {
    id: '1',
    category: 'Pizza',
    name: 'Cheese Pizza',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    ingredients: 'Cheese, Dough, Tomato Sauce',
    instructions: 'Bake pizza for 20 minutes.',
    prepTime: '20 mins',
    servings: '2',
    calories: '450',
    difficulty: 'Easy',
  },
  {
    id: '2',
    category: 'Burger',
    name: 'Chicken Burger',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    ingredients: 'Chicken, Bun, Mayo',
    instructions: 'Cook chicken and assemble burger.',
    prepTime: '25 mins',
    servings: '1',
    calories: '500',
    difficulty: 'Medium',
  },
  {
    id: '3',
    category: 'Pasta',
    name: 'White Sauce Pasta',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500',
    ingredients: 'Pasta, Milk, Cheese',
    instructions: 'Boil pasta and prepare sauce.',
    prepTime: '30 mins',
    servings: '3',
    calories: '350',
    difficulty: 'Easy',
  },
];

function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Pizza');
  const [favorites, setFavorites] = useState([]);
  const [recipes, setRecipes] = useState(initialRecipes);
  const [myRecipes, setMyRecipes] = useState([]);

  const filteredRecipes = recipes.filter(
    (item) => item.category === selectedCategory
  );

  const toggleFavorite = (recipe) => {
    const exists = favorites.find((item) => item.id === recipe.id);

    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== recipe.id));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Foodie App</Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryBtn}
            onPress={() => {
              if (item === 'My Food') {
                navigation.navigate('MyRecipes', {
                  myRecipes,
                  setMyRecipes,
                });
              } else {
                setSelectedCategory(item);
              }
            }}>
            <Text style={styles.categoryText}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.subHeading}>{selectedCategory} Recipes</Text>

      {filteredRecipes.map((recipe) => {
        const isFav = favorites.find((item) => item.id === recipe.id);

        return (
          <TouchableOpacity
            key={recipe.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', { recipe })
            }>
            <Image
              source={{ uri: recipe.image }}
              style={styles.image}
            />

            <View style={styles.rowBetween}>
              <Text style={styles.recipeTitle}>{recipe.name}</Text>

              <TouchableOpacity
                onPress={() => toggleFavorite(recipe)}>
                <Text style={{ fontSize: 24 }}>
                  {isFav ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.subHeading}>Favorites</Text>

      {favorites.map((recipe) => (
        <View key={recipe.id} style={styles.favoriteCard}>
          <Text>{recipe.name}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function DetailsScreen({ route }) {
  const { recipe } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.bigImage} />

      <Text style={styles.heading}>{recipe.name}</Text>

      <Text style={styles.info}>Ingredients: {recipe.ingredients}</Text>

      <Text style={styles.info}>
        Instructions: {recipe.instructions}
      </Text>

      <Text style={styles.info}>
        Preparation Time: {recipe.prepTime}
      </Text>

      <Text style={styles.info}>Servings: {recipe.servings}</Text>

      <Text style={styles.info}>Calories: {recipe.calories}</Text>

      <Text style={styles.info}>
        Difficulty: {recipe.difficulty}
      </Text>
    </ScrollView>
  );
}

function MyRecipesScreen({ route, navigation }) {
  const { myRecipes, setMyRecipes } = route.params;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() =>
          navigation.navigate('AddRecipe', {
            myRecipes,
            setMyRecipes,
          })
        }>
        <Text style={{ color: '#fff' }}>Add New Recipe</Text>
      </TouchableOpacity>

      {myRecipes.map((recipe, index) => (
        <View key={index} style={styles.card}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Details', { recipe })
            }>
            <Image
              source={{ uri: recipe.image }}
              style={styles.image}
            />
            <Text style={styles.recipeTitle}>{recipe.name}</Text>
          </TouchableOpacity>

          <View style={styles.rowBetween}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() =>
                navigation.navigate('EditRecipe', {
                  recipe,
                  index,
                  myRecipes,
                  setMyRecipes,
                })
              }>
              <Text>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => {
                const updated = [...myRecipes];
                updated.splice(index, 1);
                setMyRecipes(updated);
              }}>
              <Text style={{ color: '#fff' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function AddRecipeScreen({ route, navigation }) {
  const { myRecipes, setMyRecipes } = route.params;

  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');

  const saveRecipe = () => {
    const newRecipe = {
      id: Date.now().toString(),
      category: 'My Food',
      name,
      image,
      ingredients,
      instructions,
      prepTime: '20 mins',
      servings: '2',
      calories: '200',
      difficulty: 'Easy',
    };

    setMyRecipes([...myRecipes, newRecipe]);

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput
        placeholder="Recipe Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Image URL"
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        placeholder="Ingredients"
        style={styles.input}
        value={ingredients}
        onChangeText={setIngredients}
      />

      <TextInput
        placeholder="Instructions"
        style={styles.input}
        value={instructions}
        onChangeText={setInstructions}
      />

      <Button title="Save Recipe" onPress={saveRecipe} />
    </ScrollView>
  );
}

function EditRecipeScreen({ route, navigation }) {
  const { recipe, index, myRecipes, setMyRecipes } = route.params;

  const [name, setName] = useState(recipe.name);
  const [image, setImage] = useState(recipe.image);
  const [ingredients, setIngredients] = useState(recipe.ingredients);
  const [instructions, setInstructions] = useState(recipe.instructions);

  const updateRecipe = () => {
    const updatedRecipes = [...myRecipes];

    updatedRecipes[index] = {
      ...recipe,
      name,
      image,
      ingredients,
      instructions,
    };

    setMyRecipes(updatedRecipes);

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        style={styles.input}
        value={ingredients}
        onChangeText={setIngredients}
      />

      <TextInput
        style={styles.input}
        value={instructions}
        onChangeText={setInstructions}
      />

      <Button title="Update Recipe" onPress={updateRecipe} />
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen
          name="MyRecipes"
          component={MyRecipesScreen}
        />
        <Stack.Screen
          name="AddRecipe"
          component={AddRecipeScreen}
        />
        <Stack.Screen
          name="EditRecipe"
          component={EditRecipeScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  subHeading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
  },
  categoryBtn: {
    backgroundColor: '#ff7043',
    padding: 10,
    borderRadius: 10,
    marginRight: 10,
    height: 45,
  },
  categoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
  },
  bigImage: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
  recipeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  favoriteCard: {
    padding: 10,
    backgroundColor: '#ffe0b2',
    marginBottom: 10,
    borderRadius: 8,
  },
  info: {
    fontSize: 18,
    marginVertical: 8,
  },
  addBtn: {
    backgroundColor: '#4caf50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  editBtn: {
    backgroundColor: '#ffd54f',
    padding: 10,
    borderRadius: 8,
    width: 100,
    alignItems: 'center',
  },
  deleteBtn: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 8,
    width: 100,
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
  },
});