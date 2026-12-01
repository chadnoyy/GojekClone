import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import Header from './components/Header';
import ServiceGrid from './components/ServiceGrid';
import PromoBanner from './components/PromoBanner';
import MerchantsSection from './components/MerchantsSection';
import BottomNavigation from './components/BottomNavigation';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ServiceGrid />
        <PromoBanner />
        <MerchantsSection />
      </ScrollView>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  scrollContent: {
    paddingBottom: 16,
  },
});