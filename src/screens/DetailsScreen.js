import React, { useLayoutEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params;

  useLayoutEffect(() => {
    const displayId = parseInt(item.id) + 1;
    navigation.setOptions({ 
      title: `Новина #${displayId}` 
    });
  }, [navigation, item.id]);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 250 },
  textContainer: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  description: { fontSize: 16, color: '#444', lineHeight: 24 },
});