import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';

export default function PromoBanner() {
  const promos = [
    {
      id: 1,
      title: 'Diskon 50% Go-Food!',
      subtitle: 'Berlaku untuk pesanan pertama hari ini',
      bgColor: '#ff6b6b',
    },
    {
      id: 2,
      title: 'Gratis Ongkir Go-Send',
      subtitle: 'Kirim paket ke seluruh kota tanpa biaya',
      bgColor: '#feca57',
    },
    {
      id: 3,
      title: 'Cashback 30% Go-Ride',
      subtitle: 'Perjalanan pagi & sore makin hemat',
      bgColor: '#1dd1a1',
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Promo Spesial Untukmu</Text>

      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.promoList}
      >
        {promos.map((promo) => (
          <Pressable
            key={promo.id}
            style={({ pressed }) => [
              styles.promoCard,
              { backgroundColor: promo.bgColor },
              pressed && styles.promoCardPressed,
            ]}
          >
            <Text style={styles.promoTitle}>{promo.title}</Text>
            <Text style={styles.promoSubtitle}>{promo.subtitle}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 12,
  },
  promoList: {
    paddingRight: 8,
  },
  promoCard: {
    width: 260,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },
  promoCardPressed: {
    opacity: 0.8,
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 13,
    color: '#ffffff',
  },
});