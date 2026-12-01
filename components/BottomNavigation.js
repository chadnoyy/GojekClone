import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function BottomNavigation() {
  const [activeTab, setActiveTab] = useState('Home');

  const tabs = [
    { id: 'Home', label: 'Home', emoji: '🏠' },
    { id: 'Pesanan', label: 'Pesanan', emoji: '📋' },
    { id: 'Chat', label: 'Chat', emoji: '💬' },
    { id: 'Profil', label: 'Profil', emoji: '👤' },
  ];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <Pressable
            key={tab.id}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={styles.navEmoji}>{tab.emoji}</Text>
            <Text
              style={[
                styles.navLabel,
                isActive && styles.navLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingTop: 10,
    paddingBottom: 22,
    paddingHorizontal: 8,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navEmoji: {
    fontSize: 20,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6c757d',
  },
  navLabelActive: {
    color: '#00b894',
    fontWeight: '700',
  },
});