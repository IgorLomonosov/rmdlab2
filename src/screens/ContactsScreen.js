import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CONTACTS_DATA = [
  {
    title: 'Викладачі',
    data: ['Морозов А.В.', 'Савіцький Р.С.', 'Єфіменко А.А.']
  },
  {
    title: 'Студенти (Моя група)',
    data: ['Олександр', 'Марія', 'Анна', 'Дмитро', 'Максим']
  },
  {
    title: 'Адміністрація',
    data: ['Деканат ФІКТ', 'Бухгалтерія', 'Гуртожиток']
  }
];

export default function ContactsScreen() {
  
  const renderContactItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item}</Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.container}>
      <SectionList
        sections={CONTACTS_DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={renderContactItem}
        renderSectionHeader={renderSectionHeader}
        ItemSeparatorComponent={renderSeparator}
        stickySectionHeadersEnabled={true} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', 
  },
  sectionHeader: {
    backgroundColor: '#e9ecef', 
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#dee2e6',
  },
  sectionHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#495057', 
    textTransform: 'uppercase', 
  },
  itemContainer: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
  },
  itemText: {
    fontSize: 16,
    color: '#212529',
  },
  separator: {
    height: StyleSheet.hairlineWidth, 
    backgroundColor: '#ced4da',
    marginLeft: 20, 
  }
});