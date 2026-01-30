import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

interface Expense {
  id: string;
  title: string;
  amount: number;
}

const BudgetApp = () => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        title,
        amount: parseFloat(amount),
      },
    ]);

    setTitle('');
    setAmount('');
  };

  const totalAmount = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}> Budget Tracker App</Text>

      <View style={styles.inputCard}>
        <TextInput
          placeholder="Expense title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        <TextInput
          placeholder="Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={addExpense}>
          <Text style={styles.buttonText}>Add Expense</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.total}>Total Spent: ₦{totalAmount.toFixed(2)}</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseItem}>
            <Text style={styles.expenseText}>{item.title}</Text>
            <Text style={styles.expenseAmount}>₦{item.amount}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default BudgetApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffc0cb', // pink background
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#4a0033',
  },
  inputCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginBottom: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#ff69b4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#4a0033',
  },
  expenseItem: {
    backgroundColor: '#ffe4ec',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expenseText: {
    fontSize: 16,
    color: '#4a0033',
  },
  expenseAmount: {
    fontWeight: 'bold',
    color: '#b0005b',
  },
});
