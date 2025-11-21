import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography } from '../atoms/Typography';
import { colors } from '../../constants/colors';

interface AccessItemProps {
  name: string;
  type: string;
  color: string;
  initials: string;
  time: string;
}

export const AccessItem: React.FC<AccessItemProps> = ({ name, type, color, initials, time }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={[styles.icon, { backgroundColor: color }]}>
        <Typography variant="body1" color="white" style={styles.initials}>
          {initials}
        </Typography>
      </View>
      <View style={styles.content}>
        <Typography variant="body1" color="white" style={styles.name}>
          {name}
        </Typography>
        <Typography variant="body2" color="gray" style={styles.type}>
          {type}
        </Typography>
      </View>
      <Typography variant="body2" color="gray" style={styles.time}>
        {time}
      </Typography>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  type: {
    fontSize: 12,
    opacity: 0.6,
  },
  time: {
    fontSize: 12,
    opacity: 0.6,
  },
});