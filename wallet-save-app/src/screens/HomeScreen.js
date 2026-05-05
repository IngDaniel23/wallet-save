import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { Text, Button } from 'react-native-elements';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../config/constants';
import BalanceCard from '../components/BalanceCard';
import ExpensePieChart from '../components/ExpensePieChart';
import { getTransactions } from '../api/transactions';

const HomeScreen = ({ navigation }) => {
  const [transactions, setTransactions] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [balance, setBalance] = useState({
    total: 0,
    income: 0,
    expenses: 0
  });

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      navigation.replace('Login');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const loadTransactions = async () => {
    try {
      setError(null);
      const response = await getTransactions();
      
      console.log('Respuesta de las transacciones:', response);
      if (!response || !response.transactions) {
        throw new Error('No se pudieron cargar las transacciones');
      }

      setTransactions(response.transactions);
      
      // Calcular totales
      const income = response.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => {
          const amount = parseFloat(t.amount) || 0;
          return sum + amount;
        }, 0);
      
      const expenses = response.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => {
          const amount = parseFloat(t.amount) || 0;
          return sum + amount;
        }, 0);
      
      setBalance({
        total: Number((income - expenses).toFixed(2)),
        income: Number(income.toFixed(2)),
        expenses: Number(expenses.toFixed(2))
      });
    } catch (error) {
      console.error('Error loading transactions:', error);
      setError('Error al cargar las transacciones');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTransactions();
    setRefreshing(false);
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button
          title="Reintentar"
          onPress={loadTransactions}
          containerStyle={styles.retryButton}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <BalanceCard
        balance={balance.total}
        totalIncome={balance.income}
        totalExpenses={balance.expenses}
      />
      
      <ExpensePieChart
        transactions={transactions}
        totalBalance={balance.total}
      />

      <Button
        title="Cerrar Sesión"
        onPress={handleLogout}
        containerStyle={styles.button}
        buttonStyle={styles.logoutButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  errorText: {
    color: COLORS.danger,
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    width: 200,
  },
  button: {
    margin: 15,
  },
  logoutButton: {
    backgroundColor: COLORS.danger,
  },
});

export default HomeScreen; 