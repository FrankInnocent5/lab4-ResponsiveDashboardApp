// src/screens/DashboardScreen.js
import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  ScrollView,
  RefreshControl,
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import Orientation from 'react-native-orientation-locker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DashboardHeader from '../components/DashboardHeader';
import ResponsiveGrid from '../components/ResponsiveGrid';
import StatisticWidget from '../components/widgets/StatisticWidget';
import BaseWidget from '../components/widgets/BaseWidget';
import {theme} from '../styles/theme';
import {isTablet} from '../utils/responsive';

const DashboardScreen = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [orientation, setOrientation] = useState('portrait');

  useEffect(() => {
    const listener = newOrientation => {
      setOrientation(newOrientation.toLowerCase());
    };

    Orientation.getOrientation(o => setOrientation(o.toLowerCase()));
    Orientation.addOrientationListener(listener);

    return () => Orientation.removeOrientationListener(listener);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('Refreshed', 'Dashboard data has been updated.');
    }, 1500);
  };

  // Sample dashboard data
  const stats = [
    {
      id: 1,
      title: 'Total Sales',
      value: '$24.5K',
      subtitle: 'This month',
      icon: 'trending-up',
      iconColor: theme.colors.semantic.success,
      trend: 'up',
      trendValue: '+12%',
    },
    {
      id: 2,
      title: 'New Users',
      value: '1,234',
      subtitle: 'This week',
      icon: 'people',
      iconColor: theme.colors.primary.main,
      trend: 'up',
      trendValue: '+8%',
    },
    {
      id: 3,
      title: 'Orders',
      value: '456',
      subtitle: 'Today',
      icon: 'shopping-cart',
      iconColor: theme.colors.secondary.main,
      trend: 'down',
      trendValue: '-3%',
    },
    {
      id: 4,
      title: 'Revenue',
      value: '$12.3K',
      subtitle: 'This week',
      icon: 'attach-money',
      iconColor: theme.colors.accent.main,
      trend: 'up',
      trendValue: '+15%',
    },
  ];

  const isTab = isTablet();
  const isLandscape = orientation === 'landscape';

  const renderStat = item => (
    <StatisticWidget
      key={item.id}
      title={item.title}
      value={item.value}
      subtitle={item.subtitle}
      icon={item.icon}
      iconColor={item.iconColor}
      trend={item.trend}
      trendValue={item.trendValue}
      onPress={() =>
        Alert.alert(item.title, `Detailed view for ${item.title}`)
      }
    />
  );

  const numCols = isLandscape && isTab ? 4 : isLandscape ? 2 : isTab ? 2 : 1;

  return (
    <SafeAreaView style={styles.container}>
      <DashboardHeader
        title="Dashboard"
        subtitle={`Welcome back, ${isTab ? 'tablet' : 'mobile'} user!`}
        onMenuPress={() => Alert.alert('Menu', 'Menu opened')}
        onNotificationPress={() =>
          Alert.alert('Notifications', 'You have 3 notifications')
        }
        onProfilePress={() => Alert.alert('Profile', 'Profile opened')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary.main]}
          />
        }>
        {/* Statistics Section */}
        <ResponsiveGrid data={stats} renderItem={renderStat} numColumns={numCols} />

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <BaseWidget
            title="Quick Actions"
            icon="flash-on"
            iconColor={theme.colors.semantic.warning}>
            <View style={styles.actionsRow}>
              {[
                {
                  title: 'Add Product',
                  icon: 'add-box',
                  color: theme.colors.primary.main,
                },
                {
                  title: 'View Reports',
                  icon: 'assessment',
                  color: theme.colors.secondary.main,
                },
                {
                  title: 'Manage Users',
                  icon: 'group',
                  color: theme.colors.accent.main,
                },
                {
                  title: 'Settings',
                  icon: 'settings',
                  color: theme.colors.neutral.gray600,
                },
              ].map((action, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.actionItem}
                  onPress={() =>
                    Alert.alert(action.title, `${action.title} clicked`)
                  }>
                  <View
                    style={[
                      styles.actionIcon,
                      {backgroundColor: `${action.color}20`},
                    ]}>
                    <Icon name={action.icon} size={24} color={action.color} />
                  </View>
                  <Text style={styles.actionText}>{action.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </BaseWidget>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ----------------- STYLES -----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  scrollContainer: {
    paddingBottom: theme.spacing.xl,
  },
  quickActionsContainer: {
    paddingHorizontal: theme.spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    width: '22%',
    paddingVertical: theme.spacing.md,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
  },
  actionText: {
    fontSize: theme.typography.small,
    color: theme.colors.neutral.gray700,
    textAlign: 'center',
  },
});

export default DashboardScreen;
