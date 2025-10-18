// src/components/ResponsiveGrid.js
import React, {useState, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import {
  getGridColumns,
  listenForOrientationChange,
  getAdaptivePadding,
} from '../utils/responsive';
import {theme} from '../styles/theme';

const ResponsiveGrid = ({data = [], renderItem, numColumns}) => {
  const [columns, setColumns] = useState(numColumns || getGridColumns());

  useEffect(() => {
    const unsubscribe = listenForOrientationChange(() =>
      setColumns(numColumns || getGridColumns()),
    );
    return unsubscribe;
  }, [numColumns]);

  const groupedData = [];
  for (let i = 0; i < data.length; i += columns) {
    groupedData.push(data.slice(i, i + columns));
  }

  return (
    <View style={styles.container}>
      {groupedData.map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((item, i) => (
            <View key={i} style={styles.item}>
              {renderItem(item, i)}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {paddingHorizontal: getAdaptivePadding()},
  row: {flexDirection: 'row', justifyContent: 'space-between'},
  item: {flex: 1, margin: theme.spacing.sm},
});

export default ResponsiveGrid;
