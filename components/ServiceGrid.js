import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function ServiceGrid() {
  const services = [
    { id: 1, name: 'Go-Ride', emoji: '🏍️' },
    { id: 2, name: 'Go-Food', emoji: '🍕' },
    { id: 3, name: 'Go-Send', emoji: '📦' },
    { id: 4, name: 'Go-Play', emoji: '🎮' },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Layanan Populer</Text>
      
      <View style={styles.serviceGrid}>
        {services.map((service) => (
          <Pressable
            key={service.id}
            style={({ pressed }) => [
              styles.serviceCard,
              pressed && styles.serviceCardPressed,
            ]}
          >
            <Text style={styles.serviceEmoji}>{service.emoji}</Text>
            <Text style={styles.serviceName}>{service.name}</Text>
          </Pressable>
        ))}
      </View>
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
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    // Subtle shadow untuk Android & iOS sesuai Requirement 2
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  serviceCardPressed: {
    opacity: 0.75,
  },
  serviceEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
  },
});