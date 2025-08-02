import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await fetch('https://itireact-native-day3.vercel.app/');
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addToFavorites = async (product) => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      let favorites = stored ? JSON.parse(stored) : [];

      const exists = favorites.some(item => item.id === product.id);
      if (!exists) {
        favorites.push(product);
        await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
      }
    } catch (error) {
      console.log('Error adding to favorites', error);
    }
  };

  const renderImages = (images) => (
    <FlatList
      data={images}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(uri, index) => uri + index}
      renderItem={({ item }) =>
        item ? (
          <Image source={{ uri: item }} style={styles.productImage} />
        ) : null
      }
    />
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('ProductDetails', { product: item })}
      >
        {renderImages(item.images)}
        <Text style={styles.productTitle}>{item.title}</Text>
        <Text style={styles.productPrice}>{item.price} EGP</Text>
      </TouchableOpacity>

      {/* زر الإضافة للمفضلة */}
      <TouchableOpacity
        onPress={() => addToFavorites(item)}
        style={styles.favButton}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Add to Favorites</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.siteTitle}>GemStore</Text>

      {/* Cover Image with text & CTA */}
      <View style={styles.coverContainer}>
        <Image
          source={{ uri: data?.coverImages[0] }}
          style={styles.coverImage}
          resizeMode="cover"
        />
        <View style={styles.overlay}>
          <Text style={styles.coverText}>Autumn Collection 2025</Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoryBar}>
        {['MEN', 'WOMEN', 'BEAUTY', 'KIDS'].map((category) => (
          <Text key={category} style={styles.categoryText}>
            {category}
          </Text>
        ))}
      </View>

      <Text style={styles.sectionTitle}>All Products</Text>

      <FlatList
        data={data?.products}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false}
        contentContainerStyle={styles.listContent}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  siteTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 12,
  },
  coverContainer: { position: 'relative' },
  coverImage: {
    width: width,
    height: 600,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  overlay: {
    position: 'absolute',
    top: 40,
    left: 20,
  },
  coverText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  ctaButton: {
    backgroundColor: '#ff6a00',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  ctaText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  categoryBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#f1f1f1',
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    color: '#333',
  },
  listContent: {
    paddingBottom: 40,
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: '#f8f8f8',
    borderRadius: 16,
    margin: 8,
    padding: 10,
    alignItems: 'center',
    elevation: 2,
  },
  productImage: {
    width: 160,
    height: 160,
    borderRadius: 12,
    marginBottom: 8,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
  },
  productPrice: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#007bff',
    marginTop: 4,
  },
  favButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 8,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
