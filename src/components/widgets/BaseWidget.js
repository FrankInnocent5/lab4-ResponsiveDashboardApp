// src/components/widgets/BaseWidget.js
import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {theme} from '../../styles/theme';
import {isTablet} from '../../utils/responsive';

const BaseWidget = ({
  title,
  icon,
  iconColor,
  children,
  onPress,
  showArrow = false,
  style,
}) => {
  const isTab = isTablet();

  const content = (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {icon && (
            <Icon
              name={icon}
              size={isTab ? 24 : 20}
              color={iconColor || theme.colors.primary.main}
              style={styles.headerIcon}
            />
          )}
          <Text style={[styles.title, isTab && styles.tabletTitle]}>{title}</Text>
        </View>
        {showArrow && (
          <Icon
            name="chevron-right"
            size={isTab ? 24 : 20}
            color={theme.colors.neutral.gray500}
          />
        )}
      </View>
      <View>{children}</View>
    </View>
  );

  return onPress ? (
    <TouchableOpacity onPress={onPress}>{content}</TouchableOpacity>
  ) : (
    content
  );
};

const styles = StyleSheet.create({
  container: {...theme.card, marginBottom: theme.spacing.md},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  headerLeft: {flexDirection: 'row', alignItems: 'center', flex: 1},
  headerIcon: {marginRight: theme.spacing.sm},
  title: {
    fontSize: theme.typography.h4,
    fontWeight: 'bold',
    color: theme.colors.neutral.gray800,
  },
  tabletTitle: {fontSize: theme.typography.h3},
});

export default BaseWidget;
