import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function MerchantsSection() {
  const merchants = [
    {
      id: 1,
      name: 'Kopi Kenangan Mantan',
      category: 'Minuman & Kopi',
      rating: '4.8',
      emoji: '☕',
    },
    {
      id: 2,
      name: 'Ayam Geprek Mas Bro',
      category: 'Makanan Berat',
      rating: '4.7',
      emoji: '🍗',
    },
    {
      id: 3,
      name: 'Martabak Sultan 88',
      category: 'Camilan Manis',
      rating: '4.9',
      emoji: '🥞',
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Merchant Terdekat</Text>

      {merchants.map((merchant) => (
        <Pressable
          key={merchant.id}
          style={({ pressed }) => [
            styles.merchantCard,
            pressed && styles.merchantCardPressed,
          ]}
        >
          <View style={styles.merchantIconBox}>
            <Text style={styles.merchantEmoji}>{merchant.emoji}</Text>
          </View>

          <View style={styles.merchantInfo}>
            <Text style={styles.merchantName}>{merchant.name}</Text>
            <Text style={styles.merchantCategory}>{merchant.category}</Text>
          </View>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {merchant.rating}</Text>
          </View>
        </Pressable>
      ))}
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
  merchantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  merchantCardPressed: {
    opacity: 0.75,
  },
  merchantIconBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#f1f3f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  merchantEmoji: {
    fontSize: 24,
  },
  merchantInfo: {
    flex: 1,
  },
  merchantName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 2,
  },
  merchantCategory: {
    fontSize: 13,
    color: '#666666',
  },
  ratingBadge: {
    backgroundColor: '#fff9db',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
  },
});