import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const Calculator = () => {
  const [display, setDisplay] = useState<string>('');

  const handlePress = (value: string) => {
    setDisplay(display + value);
  };

  const handleClear = () => {
    setDisplay('');
  };

  const handleCalculate = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch (error) {
      setDisplay('Error');
    }
  };

  const renderButton = (value: string, onPress: () => void) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{value}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{display || '0'}</Text>
      </View>

      <View style={styles.row}>
        {renderButton('7', () => handlePress('7'))}
        {renderButton('8', () => handlePress('8'))}
        {renderButton('9', () => handlePress('9'))}
        {renderButton('/', () => handlePress('/'))}
      </View>

      <View style={styles.row}>
        {renderButton('4', () => handlePress('4'))}
        {renderButton('5', () => handlePress('5'))}
        {renderButton('6', () => handlePress('6'))}
        {renderButton('*', () => handlePress('*'))}
      </View>

      <View style={styles.row}>
        {renderButton('1', () => handlePress('1'))}
        {renderButton('2', () => handlePress('2'))}
        {renderButton('3', () => handlePress('3'))}
        {renderButton('-', () => handlePress('-'))}
      </View>

      <View style={styles.row}>
        {renderButton('0', () => handlePress('0'))}
        {renderButton('C', handleClear)}
        {renderButton('=', handleCalculate)}
        {renderButton('+', () => handlePress('+'))}
      </View>
    </SafeAreaView>
  );
};

export default Calculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    justifyContent: 'center',
  },
  display: {
    padding: 20,
    backgroundColor: '#000',
    marginBottom: 10,
  },
  displayText: {
    fontSize: 36,
    color: '#0f0',
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#333',
    width: 50,
    height: 50,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 22,
    color: '#fff',
  },
});
