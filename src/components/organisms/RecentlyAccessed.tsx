import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AccessItem } from '../molecules/AccessItem';

export const RecentlyAccessed: React.FC = () => {
  const recentItems = [
    { id: '1', name: 'Rahmat IG', type: 'Instagram', color: '#EA4335', initials: 'RI', time: '1 minute' },
    { id: '2', name: 'Rian Facebook', type: 'Facebook', color: '#1877F2', initials: 'RF', time: '18 hours' },
    { id: '3', name: 'Shopee Rahmat', type: 'Shopee', color: '#0969DA', initials: 'SR', time: '2 days' },
    { id: '4', name: 'BNI Rahmat', type: 'Bank BNI', color: '#F59E0B', initials: 'BR', time: '2 weeks' },
  ];

  return (
    <View style={styles.container}>
      {recentItems.map((item) => (
        <AccessItem
          key={item.id}
          name={item.name}
          type={item.type}
          color={item.color}
          initials={item.initials}
          time={item.time}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
});