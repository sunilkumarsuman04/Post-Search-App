import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import PostCard from "../../components/PostCard";
import { fetchPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [tempSearch, setTempSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadSavedSearch();
    loadFavorites();
    loadPosts();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(tempSearch);
    }, 300);

    return () => clearTimeout(timer);
  }, [tempSearch]);

  // Load saved search
  const loadSavedSearch = async () => {
    const savedText = await AsyncStorage.getItem("searchText");
    if (savedText) {
      setSearch(savedText);
      setTempSearch(savedText);
    }
  };

  // Load favorites
  const loadFavorites = async () => {
    const stored = await AsyncStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  };

  // Fetch posts
  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data);
      setFilteredPosts(data);
    } catch (e) {
      console.log("API error:", e);
      setError("Unable to fetch posts. Check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  // Pull refresh
  const onRefresh = async () => {
    try {
      setRefreshing(true);
      const data = await fetchPosts();
      setPosts(data);
      setFilteredPosts(data);
    } catch (e) {
      console.log("Refresh error", e);
    } finally {
      setRefreshing(false);
    }
  };

  // Search handler
  const handleSearch = async (text: string) => {
    setSearch(text);
    await AsyncStorage.setItem("searchText", text);

    const filtered = posts.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredPosts(filtered);
  };

  // Favorite toggle
  const toggleFavorite = async (id: number) => {
    let updated;

    if (favorites.includes(id)) {
      updated = favorites.filter((item) => item !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    await AsyncStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading posts...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Post Search App</Text>

      {/* 🔍 Modern Search Box */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#64748b" />

        <TextInput
          placeholder="Search posts by title..."
          value={tempSearch}
          onChangeText={setTempSearch}
          placeholderTextColor="#94a3b8"
          style={[
            styles.input,
            Platform.OS === "web" && {
              outlineStyle: "none",   // ✅ removes black outline on web
              boxShadow: "none",      // ✅ removes browser shadow
              borderWidth: 0,         // ✅ removes border
            },
          ]}
        />

        {tempSearch.length > 0 && (
          <TouchableOpacity onPress={() => setTempSearch("")}>
            <Ionicons name="close-circle" size={20} color="#94a3b8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Posts */}
      {filteredPosts.length === 0 ? (
        <Text style={styles.empty}>No posts found.</Text>
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          refreshing={refreshing}
          onRefresh={onRefresh}
          renderItem={({ item }) => (
            <PostCard
              title={item.title}
              body={item.body}
              isFavorite={favorites.includes(item.id)}
              onToggle={() => toggleFavorite(item.id)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 15,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    borderRadius: 16,
    marginBottom: 16,
    height: 52,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    color: "#0f172a",
    borderWidth: 0,   // ✅ ensures no border on all platforms
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#64748b",
  },
  error: {
    color: "#dc2626",
    fontSize: 16,
    textAlign: "center",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
