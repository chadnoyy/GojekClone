import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      {/* Bagian Kiri: Teks Sapaan & Lokasi */}
      <View style={styles.headerLeft}>
        <Text style={styles.greeting}>Selamat Pagi, Richard! 👋</Text>
        <Text style={styles.location}>📍 Jakarta Pusat</Text>
      </View>

      {/* Bagian Kanan: Lingkaran Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>👤</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#00b894',
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingTop: 36,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#e0e0e0',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
  },
});