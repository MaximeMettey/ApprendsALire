import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StarRatingProps {
  stars: number;
  maxStars?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ stars, maxStars = 3 }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: maxStars }).map((_, index) => (
        <Text key={index} style={styles.star}>
          {index < stars ? '⭐' : '☆'}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 4,
  },
  star: {
    fontSize: 24,
  },
});
