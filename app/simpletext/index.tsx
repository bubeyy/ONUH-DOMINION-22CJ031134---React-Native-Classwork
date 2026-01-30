import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

const TextApp = () => {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Text App</Text>

      <TextInput
        style={styles.input}
        placeholder="Type something..."
        placeholderTextColor="#6fa8dc"
        value={text}
        onChangeText={setText}
      />

      <View style={styles.outputBox}>
        <Text style={styles.outputText}>
          {text || 'Your text will appear here'}
        </Text>
      </View>
    </View>
  );
};

export default TextApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b3c5d', // unique deep blue
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e6f2ff',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 20,
  },
  outputBox: {
    backgroundColor: '#1c5d99',
    borderRadius: 12,
    padding: 16,
    minHeight: 80,
    justifyContent: 'center',
  },
  outputText: {
    fontSize: 16,
    color: '#f0f8ff',
    textAlign: 'center',
  },
});
