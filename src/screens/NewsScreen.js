import React, { useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, SafeAreaView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { INITIAL_NEWS, generateNews } from '../data/mockData';

export default function NewsScreen({navigation}) {
  const [news, setNews] = useState(INITIAL_NEWS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setNews(generateNews(15, 0)); 
      setIsRefreshing(false);
    }, 1500);
  };

  const handleLoadMore = () => {
    if (isLoadingMore) return; 
    
    setIsLoadingMore(true);
    setTimeout(() => {
      const newItems = generateNews(10, news.length); 
      setNews((prevNews) => [...prevNews, ...newItems]);
      setIsLoadingMore(false);
    }, 1500);
  };

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.8}
      onPress={() => navigation.navigate('Details', { item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderSeparator = () => <View style={styles.separator} />;
  
  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Свіжі Публікації</Text>
    </View>
  );

  const renderFooter = () => {
    if (!isLoadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={renderNewsItem}
        
        ItemSeparatorComponent={renderSeparator}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5} 
        
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        windowSize={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', marginHorizontal: 15, borderRadius: 10, overflow: 'hidden' },
  image: { width: '100%', height: 150 },
  textContainer: { padding: 15 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  description: { fontSize: 14, color: '#666' },
  
  separator: { height: 15 },
  header: { padding: 10, backgroundColor: '#e0e0e0', marginBottom: 15, borderRadius: 5, marginHorizontal: 15, marginTop: 10 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', textAlign: 'center', color: '#555' },
  footer: { padding: 20, alignItems: 'center' }
});