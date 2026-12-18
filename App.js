import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  StatusBar,
} from 'react-native';

const API_URL =
  'https://jsonplaceholder.typicode.com/posts?_limit=5';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // Fetch API data
  const fetchPosts = useCallback(async () => {
    setError('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError('Unable to load data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Load data when app starts
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Refresh data
  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>MEGSYRA</Text>
        <Text style={styles.subtitle}>REST API Integration</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <Text style={styles.heading}>Online API Data</Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.message}>Loading data...</Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.error}>{error}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                setLoading(true);
                fetchPosts();
              }}
            >
              <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.success}>
              Successfully fetched {posts.length} records
            </Text>

            {posts.map((post) => (
              <View key={post.id} style={styles.card}>
                <Text style={styles.cardTitle}>
                  {post.id}. {post.title}
                </Text>

                <Text style={styles.cardText}>
                  {post.body}
                </Text>
              </View>
            ))}

            <TouchableOpacity
              style={styles.button}
              onPress={onRefresh}
            >
              <Text style={styles.buttonText}>Refresh Data</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#1D4ED8',
    padding: 25,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#DBEAFE',
    marginTop: 5,
  },
  content: {
    padding: 18,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E293B',
  },
  center: {
    alignItems: 'center',
    padding: 30,
  },
  message: {
    marginTop: 12,
    color: '#475569',
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 15,
  },
  success: {
    color: '#15803D',
    marginBottom: 12,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
