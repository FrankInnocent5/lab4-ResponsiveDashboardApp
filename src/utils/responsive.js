// src/utils/responsive.js
import {Dimensions, PixelRatio, Platform} from 'react-native';

// screen dimensions
let screenData = Dimensions.get('window');

// Breakpoints
export const breakpoints = {
  small: 350,
  medium: 400,
  large: 500,
  tablet: 768,
  desktop: 1024,
};

export const getDeviceType = () => {
  const {width} = screenData;
  if (width < breakpoints.small) return 'small';
  if (width < breakpoints.medium) return 'medium';
  if (width < breakpoints.large) return 'large';
  if (width < breakpoints.tablet) return 'tablet';
  return 'desktop';
};

// Width / Height / Font scaling
export const wp = percentage =>
  Math.round(PixelRatio.roundToNearestPixel((percentage * screenData.width) / 100));

export const hp = percentage =>
  Math.round(PixelRatio.roundToNearestPixel((percentage * screenData.height) / 100));

export const rf = size => {
  const scale = screenData.width / 320;
  const newSize = size * scale;
  return Platform.OS === 'ios'
    ? Math.round(PixelRatio.roundToNearestPixel(newSize))
    : Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
};

// Columns based on device
export const getGridColumns = () => {
  const deviceType = getDeviceType();
  switch (deviceType) {
    case 'small':
      return 1;
    case 'medium':
    case 'large':
      return 2;
    case 'tablet':
      return 3;
    default:
      return 4;
  }
};

// Update screen data
export const updateScreenData = () => {
  screenData = Dimensions.get('window');
};

// Orientation listener (modern syntax)
export const listenForOrientationChange = callback => {
  const handler = () => {
    updateScreenData();
    callback();
  };
  const subscription = Dimensions.addEventListener('change', handler);
  return () => subscription?.remove?.();
};

// Spacing + Typography
export const spacing = {
  xs: wp(1),
  sm: wp(2),
  md: wp(4),
  lg: wp(6),
  xl: wp(8),
};

export const typography = {
  h1: rf(28),
  h2: rf(24),
  h3: rf(20),
  h4: rf(18),
  body: rf(16),
  caption: rf(14),
  small: rf(12),
};

// Tablet check
export const isTablet = () => {
  const type = getDeviceType();
  return type === 'tablet' || type === 'desktop';
};

// Adaptive padding
export const getAdaptivePadding = () => {
  const type = getDeviceType();
  switch (type) {
    case 'small':
    case 'medium':
      return spacing.md;
    case 'large':
      return spacing.lg;
    default:
      return spacing.xl;
  }
};
