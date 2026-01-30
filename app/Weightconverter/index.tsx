import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const WeightConverter = () => {
  const [kg, setKg] = useState('');
  const [lb, setLb] = useState('');

  const kgToLb = () => {
    if (!kg) return;
    const pounds = parseFloat(kg) * 2.20462;
    setLb(pounds.toFixed(2));
  };

  const lbToKg = () => {
    if (!lb) return;
    const kilograms = parseFloat(lb) / 2.20462;
    setKg(kilograms.toFixed(2));
  };

  const clearFields = () => {
    setKg('');
    setLb('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Weight Converter App</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Kilograms (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter kg"
          keyboardType="numeric"
          value={kg}
          onChangeText={setKg}
        />

        <TouchableOpacity style={styles.button} onPress={kgToLb}>
          <Text style={styles.buttonText}>Convert to Pounds</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Pounds (lb)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter lb"
          keyboardType="numeric"
          value={lb}
          onChangeText={setLb}
        />

        <TouchableOpacity style={styles.button} onPress={lbToKg}>
          <Text style={styles.buttonText}>Convert to Kilograms</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.clearButton]}
          onPress={clearFields}
        >
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WeightConverter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1e293b',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 14,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#475569',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 14,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#e5e7eb',
  },
  clearText: {
    color: '#1e293b',
    fontWeight: 'bold',
  },
});
