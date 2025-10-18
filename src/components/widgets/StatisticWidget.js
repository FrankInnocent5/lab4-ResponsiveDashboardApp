// src/components/widgets/StatisticWidget.js
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BaseWidget from './BaseWidget';
import {theme} from '../../styles/theme';
import {isTablet} from '../../utils/responsive';

const StatisticWidget = ({
  title,
  value,
  subtitle,
  icon,
  iconColor,
  trend,
  trendValue,
  onPress,
}) => {
  const isTab = isTablet();
  const trendColor =
    trend === 'up'
      ? theme.colors.semantic.success
      : theme.colors.semantic.error;

  return (
    <BaseWidget
      title={title}
      icon={icon}
      iconColor={iconColor}
      onPress={onPress}
      showArrow={!!onPress}>
      <View style={styles.center}>
        <Text style={[styles.value, isTab && styles.tabletValue]}>{value}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, isTab && styles.tabletSubtitle]}>
            {subtitle}
          </Text>
        )}
        {trend && trendValue && (
          <View style={styles.trendRow}>
            <Icon
              name={trend === 'up' ? 'trending-up' : 'trending-down'}
              size={isTab ? 18 : 16}
              color={trendColor}
            />
            <Text style={[styles.trendValue, {color: trendColor}]}>
              {trendValue}
            </Text>
          </View>
        )}
      </View>
    </BaseWidget>
  );
};

const styles = StyleSheet.create({
  center: {alignItems: 'center'},
  value: {
    fontSize: theme.typography.h1,
    fontWeight: 'bold',
    color: theme.colors.neutral.gray800,
  },
  subtitle: {color: theme.colors.neutral.gray600},
  trendRow: {flexDirection: 'row', alignItems: 'center', gap: 4},
  trendValue: {fontWeight: 'bold'},
});

export default StatisticWidget;
