import React from 'react';
import { View, Platform, Dimensions } from 'react-native';
import { Text } from 'react-native-elements';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import PieChartRN from 'react-native-pie-chart';

const ExpensePieChart = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <View style={{ padding: 20, alignItems: 'center' }}>
        <Text>No hay transacciones para mostrar</Text>
      </View>
    );
  }

  // Agrupar transacciones por categoría
  const groupedTransactions = transactions.reduce((acc, transaction) => {
    const key = transaction.category_name;
    if (!acc[key]) {
      acc[key] = {
        name: key,
        value: 0,
        color: transaction.category_color
      };
    }
    acc[key].value += Math.abs(parseFloat(transaction.amount));
    return acc;
  }, {});

  const data = Object.values(groupedTransactions);
  const deviceWidth = Dimensions.get('window').width;

  if (Platform.OS === 'web') {
    const chartWidth = Math.min(deviceWidth - 40, 500);
    return (
      <View style={styles.webContainer}>
        <PieChart 
          width={chartWidth} 
          height={300} 
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${parseFloat(value).toFixed(2)}`} />
          <Legend />
        </PieChart>
      </View>
    );
  }

  // Preparar datos para la versión móvil
  const series = data.map(item => parseFloat(item.value));
  const sliceColors = data.map(item => item.color);
  const total = series.reduce((sum, value) => sum + value, 0);
  const chartSize = Math.min(deviceWidth - 60, 300);

  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        <PieChartRN
          widthAndHeight={chartSize}
          series={series}
          sliceColor={sliceColors}
        />
      </View>
      <View style={styles.legendContainer}>
        {data.map((item, index) => {
          const percentage = ((item.value / total) * 100).toFixed(1);
          return (
            <View key={index} style={styles.legendItem}>
              <View style={[styles.colorIndicator, { backgroundColor: item.color }]} />
              <View style={styles.legendTextContainer}>
                <Text style={styles.categoryName}>{item.name}</Text>
                <Text style={styles.amount}>
                  ${parseFloat(item.value).toFixed(2)} ({percentage}%)
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = {
  webContainer: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    padding: 20,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  legendContainer: {
    marginTop: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  colorIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  legendTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
  },
  amount: {
    fontSize: 14,
    color: '#666',
  },
};

export default ExpensePieChart; 