import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import PostCard from "../../components/PostCard";
import { fetchPosts } from "../../services/api";

export default function Explore() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    loadFavorites();
    loadPosts();
  }, []);

  const loadFavorites = async () => {
    const stored = await AsyncStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  };

  const loadPosts = async () => {
    const data = await fetchPosts();
    setPosts(data);
  };

  const favoritePosts = posts.filter((post) =>
    favorites.includes(post.id)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>❤️ Favorite Posts</Text>

      {favoritePosts.length === 0 ? (
        <Text>No favorites added yet.</Text>
      ) : (
        <FlatList
          data={favoritePosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard title={item.title} body={item.body} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f1f5f9",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
