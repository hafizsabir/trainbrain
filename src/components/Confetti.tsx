import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

interface ConfettiProps {
  onComplete?: () => void;
}

const { width, height } = Dimensions.get('window');
const CONFETTI_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const CONFETTI_COUNT = 50;

const Confetti: React.FC<ConfettiProps> = ({ onComplete }) => {
  const confettiPieces = useRef(
    Array.from({ length: CONFETTI_COUNT }, (_, i) => ({
      id: i,
      x: new Animated.Value(Math.random() * width),
      y: new Animated.Value(-20),
      rotation: new Animated.Value(0),
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: Math.random() * 8 + 4,
      duration: Math.random() * 2000 + 2000,
    }))
  ).current;

  useEffect(() => {
    const animations = confettiPieces.map((piece) => {
      const fallAnimation = Animated.timing(piece.y, {
        toValue: height + 100,
        duration: piece.duration,
        useNativeDriver: false,
      });

      const rotateAnimation = Animated.loop(
        Animated.timing(piece.rotation, {
          toValue: 1,
          duration: Math.random() * 1000 + 500,
          useNativeDriver: true,
        })
      );

      return Animated.parallel([fallAnimation, rotateAnimation]);
    });

    Animated.parallel(animations).start(() => {
      if (onComplete) {
        onComplete();
      }
    });
  }, []);

  return (
    <View style={styles.container} pointerEvents="none">
      {confettiPieces.map((piece) => {
        const rotation = piece.rotation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        });

        return (
          <Animated.View
            key={piece.id}
            style={[
              styles.confettiPiece,
              {
                left: piece.x,
                top: piece.y,
                width: piece.size,
                height: piece.size,
                backgroundColor: piece.color,
                transform: [{ rotate: rotation }],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  confettiPiece: {
    position: 'absolute',
    borderRadius: 2,
  },
});

export default Confetti;

