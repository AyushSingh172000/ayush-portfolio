import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, useWindowDimensions, Platform } from 'react-native';

const BackgroundMesh = ({ children }) => {
  const { width, height } = useWindowDimensions();
  
  // Animation refs for the three glowing blobs
  const blob1X = useRef(new Animated.Value(0)).current;
  const blob1Y = useRef(new Animated.Value(0)).current;
  const blob2X = useRef(new Animated.Value(0)).current;
  const blob2Y = useRef(new Animated.Value(0)).current;
  const blob3X = useRef(new Animated.Value(0)).current;
  const blob3Y = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Helper to create drifting animations
    const createDriftAnimation = (valX, valY, scaleXVal = 100, scaleYVal = 100) => {
      const duration = 20000 + Math.random() * 10000; // 20-30s
      
      const animX = Animated.loop(
        Animated.sequence([
          Animated.timing(valX, {
            toValue: scaleXVal,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(valX, {
            toValue: -scaleXVal,
            duration: duration * 1.2,
            useNativeDriver: true,
          }),
          Animated.timing(valX, {
            toValue: 0,
            duration: duration * 0.8,
            useNativeDriver: true,
          }),
        ])
      );

      const animY = Animated.loop(
        Animated.sequence([
          Animated.timing(valY, {
            toValue: -scaleYVal,
            duration: duration * 0.9,
            useNativeDriver: true,
          }),
          Animated.timing(valY, {
            toValue: scaleYVal,
            duration: duration * 1.1,
            useNativeDriver: true,
          }),
          Animated.timing(valY, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      );

      return { animX, animY };
    };

    const blob1 = createDriftAnimation(blob1X, blob1Y, 150, 100);
    const blob2 = createDriftAnimation(blob2X, blob2Y, -120, 130);
    const blob3 = createDriftAnimation(blob3X, blob3Y, 80, -150);

    blob1.animX.start();
    blob1.animY.start();
    blob2.animX.start();
    blob2.animY.start();
    blob3.animX.start();
    blob3.animY.start();

    return () => {
      blob1.animX.stop();
      blob1.animY.stop();
      blob2.animX.stop();
      blob2.animY.stop();
      blob3.animX.stop();
      blob3.animY.stop();
    };
  }, [blob1X, blob1Y, blob2X, blob2Y, blob3X, blob3Y]);

  // Adjust blob sizes dynamically based on window size
  const blobSize = Math.max(width, height) * 0.45;

  return (
    <View style={styles.container}>
      {/* Background Blobs */}
      <View style={StyleSheet.absoluteFill}>
        {/* Blob 1: Electric Cyan */}
        <Animated.View
          style={[
            styles.blob,
            {
              width: blobSize,
              height: blobSize,
              borderRadius: blobSize / 2,
              backgroundColor: 'rgba(0, 240, 255, 0.15)', // Cyan
              top: height * 0.1,
              left: width * 0.5,
              transform: [{ translateX: blob1X }, { translateY: blob1Y }],
            },
          ]}
        />
        
        {/* Blob 2: Deep Blue */}
        <Animated.View
          style={[
            styles.blob,
            {
              width: blobSize * 1.2,
              height: blobSize * 1.2,
              borderRadius: (blobSize * 1.2) / 2,
              backgroundColor: 'rgba(0, 119, 255, 0.15)', // Blue
              top: height * 0.5,
              left: -blobSize * 0.2,
              transform: [{ translateX: blob2X }, { translateY: blob2Y }],
            },
          ]}
        />
        
        {/* Blob 3: Violet/Purple */}
        <Animated.View
          style={[
            styles.blob,
            {
              width: blobSize * 0.9,
              height: blobSize * 0.9,
              borderRadius: (blobSize * 0.9) / 2,
              backgroundColor: 'rgba(139, 92, 246, 0.12)', // Purple
              top: height * 0.7,
              left: width * 0.6,
              transform: [{ translateX: blob3X }, { translateY: blob3Y }],
            },
          ]}
        />
        
        {/* Subtle grid pattern overlay for Web */}
        {Platform.OS === 'web' && (
          <View style={styles.gridOverlay} />
        )}
      </View>

      {/* Main Content */}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e17', // Dark navy background
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    ...Platform.select({
      web: {
        filter: 'blur(90px)',
      },
      default: {
        // Native fallback uses blurRadius on the parent, but since View doesn't support blurRadius directly,
        // we rely on absolute positioning and standard alpha values.
        opacity: 0.8,
      },
    }),
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 0)',
    backgroundSize: '30px 30px',
    pointerEvents: 'none',
  },
  content: {
    flex: 1,
    zIndex: 1,
  },
});

export default BackgroundMesh;
