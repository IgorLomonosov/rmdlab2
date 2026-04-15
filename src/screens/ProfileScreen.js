import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileCard}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} 
          style={styles.avatar} 
        />
        <Text style={styles.name}>Ломоносов Ігор Олегович</Text>
        <Text style={styles.group}>Група: ІПЗ-22-4</Text>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Лабораторна робота №2</Text>
          <Text style={styles.infoText}>Тема: Вкладена навігація та оптимізація списків</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f2f5', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  profileCard: { 
    backgroundColor: '#fff', 
    padding: 30, 
    borderRadius: 20, 
    alignItems: 'center', 
    width: '85%', 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 8 
  },
  avatar: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    marginBottom: 20, 
    backgroundColor: '#e1e4e8' 
  },
  name: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#212529', 
    textAlign: 'center' 
  },
  group: { 
    fontSize: 16, 
    color: '#6c757d', 
    marginTop: 5 
  },
  infoBox: { 
    marginTop: 25, 
    paddingTop: 20, 
    borderTopWidth: 1, 
    borderTopColor: '#eee', 
    width: '100%' 
  },
  infoTitle: { 
    fontWeight: 'bold', 
    color: '#007AFF', 
    textAlign: 'center' 
  },
  infoText: { 
    textAlign: 'center', 
    color: '#495057', 
    fontSize: 14, 
    marginTop: 5 
  }
});