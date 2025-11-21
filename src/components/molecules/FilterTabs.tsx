import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography } from '../atoms/Typography';
import { colors } from '../../constants/colors';

export const FilterTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Category');

  const tabs = ['Category', 'Platform'];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[
            styles.tab,
            activeTab === tab && styles.activeTab,
          ]}
          onPress={() => setActiveTab(tab)}
        >
          <Typography
            variant="body1"
            color={activeTab === tab ? 'white' : 'gray'}
            style={styles.tabText}
          >
            {tab}
          </Typography>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.primary.medium,
  },
  activeTab: {
    backgroundColor: colors.primary.light,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
  },
});