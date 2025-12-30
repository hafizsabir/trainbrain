import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

interface TimerProps {
  initialSeconds: number;
  onTimeUp: () => void;
  isActive: boolean;
}

const { width } = Dimensions.get('window');
const TIMER_SIZE = Math.min(width * 0.3, 140);
const STROKE_WIDTH = 10;

const Timer: React.FC<TimerProps> = ({ initialSeconds, onTimeUp, isActive }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const popAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isActive) return;

    // Reset
    setSeconds(initialSeconds);
    popAnim.setValue(1);

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, initialSeconds, onTimeUp]);

  useEffect(() => {
    if (seconds <= 10 && seconds > 0 && isActive) {
      // Pop animation with red color when 10 seconds remain
      Animated.sequence([
        Animated.parallel([
          Animated.timing(popAnim, {
            toValue: 1.3,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1.15,
            duration: 150,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(popAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }
  }, [seconds, isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = seconds / initialSeconds;
  const isWarning = seconds <= 10;

  const timerColor = isWarning
    ? '#ef4444'  // Red when 10 seconds or less
    : '#10b981'; // Green otherwise

  const bgColor = isWarning
    ? '#fef2f2'  // Red background when warning
    : '#f0fdf4'; // Green background otherwise

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.timerCard,
          {
            borderColor: timerColor,
            backgroundColor: bgColor,
            transform: [{ scale: popAnim }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.timerWrapper,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Circular Timer - Only Progress Circle and Time */}
          <View style={[styles.circleContainer, { width: TIMER_SIZE, height: TIMER_SIZE }]}>
            {/* Background Circle */}
            <View
              style={[
                styles.circleBackground,
                {
                  width: TIMER_SIZE,
                  height: TIMER_SIZE,
                  borderRadius: TIMER_SIZE / 2,
                  borderWidth: STROKE_WIDTH,
                  borderColor: '#e5e7eb',
                },
              ]}
            />
            
            {/* Progress Circle */}
            <View
              style={[
                styles.progressContainer,
                {
                  width: TIMER_SIZE,
                  height: TIMER_SIZE,
                  borderRadius: TIMER_SIZE / 2,
                },
              ]}
            >
              {/* Top half progress */}
              {progress <= 0.5 ? (
                <View
                  style={[
                    styles.progressHalf,
                    {
                      width: TIMER_SIZE,
                      height: TIMER_SIZE / 2,
                      borderTopWidth: STROKE_WIDTH,
                      borderLeftWidth: STROKE_WIDTH,
                      borderRightWidth: STROKE_WIDTH,
                      borderTopColor: timerColor,
                      borderLeftColor: timerColor,
                      borderRightColor: timerColor,
                      borderTopLeftRadius: TIMER_SIZE / 2,
                      borderTopRightRadius: TIMER_SIZE / 2,
                      opacity: (progress / 0.5),
                    },
                  ]}
                />
              ) : (
                <View
                  style={[
                    styles.progressHalf,
                    {
                      width: TIMER_SIZE,
                      height: TIMER_SIZE / 2,
                      borderTopWidth: STROKE_WIDTH,
                      borderLeftWidth: STROKE_WIDTH,
                      borderRightWidth: STROKE_WIDTH,
                      borderTopColor: timerColor,
                      borderLeftColor: timerColor,
                      borderRightColor: timerColor,
                      borderTopLeftRadius: TIMER_SIZE / 2,
                      borderTopRightRadius: TIMER_SIZE / 2,
                    },
                  ]}
                />
              )}
              
              {/* Bottom half progress */}
              {progress > 0.5 && (
                <View
                  style={[
                    styles.progressHalf,
                    {
                      width: TIMER_SIZE,
                      height: TIMER_SIZE / 2,
                      borderBottomWidth: STROKE_WIDTH,
                      borderLeftWidth: STROKE_WIDTH,
                      borderRightWidth: STROKE_WIDTH,
                      borderBottomColor: timerColor,
                      borderLeftColor: timerColor,
                      borderRightColor: timerColor,
                      borderBottomLeftRadius: TIMER_SIZE / 2,
                      borderBottomRightRadius: TIMER_SIZE / 2,
                      opacity: ((progress - 0.5) / 0.5),
                    },
                  ]}
                />
              )}
            </View>

            {/* Digital Time Text - Centered */}
            <View style={styles.timeContainer}>
              <Animated.Text
                style={[
                  styles.time,
                  { color: timerColor },
                  {
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              >
                {formatTime(seconds)}
              </Animated.Text>
            </View>
          </View>

          <Text style={styles.label}>Time Remaining</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    alignItems: 'center',
    width: '100%',
  },
  timerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 3,
    width: '100%',
    maxWidth: 400,
  },
  timerWrapper: {
    alignItems: 'center',
  },
  circleContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  circleBackground: {
    position: 'absolute',
  },
  progressContainer: {
    position: 'absolute',
    overflow: 'hidden',
  },
  progressHalf: {
    position: 'absolute',
  },
  timeContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  time: {
    fontSize: Math.min(width * 0.055, 26),
    fontWeight: 'bold',
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 8,
  },
});

export default Timer;
