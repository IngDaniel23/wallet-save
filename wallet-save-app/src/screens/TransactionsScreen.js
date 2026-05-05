import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Modal,
} from 'react-native';
import { Text } from 'react-native-elements';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS } from '../config/constants';
import { getTransactions, deleteTransaction } from '../api/transactions';
import CategoryIcon from '../components/CategoryIcon';
import TransactionForm from '../components/TransactionForm';

const TransactionItem = ({ item, onDelete }) => {
  const isExpense = item.type === 'expense';
  const amount = isExpense ? -item.amount : item.amount;

  return (
    <View style={styles.transactionItem}>
      <CategoryIcon
        name={item.category_icon}
        color={item.category_color}
        size={20}
      />
      <View style={styles.transactionInfo}>
        <Text style={styles.categoryName}>{item.category_name}</Text>
        <Text style={styles.description} numberOfLines={1}>
          {item.description || 'Sin descripción'}
        </Text>
        <Text style={styles.date}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
      <View style={styles.amountContainer}>
        <Text
          style={[
            styles.amount,
            { color: isExpense ? COLORS.danger : COLORS.success },
          ]}
        >
          {amount.toLocaleString('es-MX', {
            style: 'currency',
            currency: 'MXN',
          })}
        </Text>
        <TouchableOpacity
          onPress={() => onDelete(item.transaction_id)}
          style={styles.deleteButton}
        >
          <FontAwesome name="trash" size={16} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const TransactionsScreen = () => {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const loadTransactions = async (pageNum = 1, shouldRefresh = false) => {
    if (loading || (!hasMore && !shouldRefresh)) return;

    try {
      setLoading(true);
      const response = await getTransactions(pageNum);
      const newTransactions = response.transactions;

      if (shouldRefresh) {
        setTransactions(newTransactions);
      } else {
        setTransactions([...transactions, ...newTransactions]);
      }

      setHasMore(pageNum < response.totalPages);
      setPage(pageNum);
    } catch (error) {
      console.error('Error loading transactions:', error);
      alert('Error al cargar las transacciones');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadTransactions(1, true);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadTransactions(page + 1);
    }
  };

  const handleDelete = async (transactionId) => {
    try {
      await deleteTransaction(transactionId);
      handleRefresh();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      alert('Error al eliminar la transacción');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={transactions}
        renderItem={({ item }) => (
          <TransactionItem item={item} onDelete={handleDelete} />
        )}
        keyExtractor={(item) => item.transaction_id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay transacciones</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowForm(true)}
      >
        <FontAwesome name="plus" size={24} color={COLORS.white} />
      </TouchableOpacity>

      <Modal
        visible={showForm}
        animationType="slide"
        onRequestClose={() => setShowForm(false)}
      >
        <TransactionForm
          onSuccess={handleRefresh}
          onClose={() => setShowForm(false)}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 10,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 10,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: COLORS.darkGray,
    marginTop: 2,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  deleteButton: {
    padding: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.gray,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default TransactionsScreen; 