import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  TouchableOpacity,
} from 'react-native';
import { Input, Button, Text } from 'react-native-elements';
import { FontAwesome } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { COLORS, TRANSACTION_TYPES } from '../config/constants';
import { getCategories } from '../api/categories';
import { createTransaction } from '../api/transactions';

const TransactionForm = ({ onSuccess, onClose }) => {
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category_id: '',
    type: TRANSACTION_TYPES.EXPENSE,
    date: new Date(),
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadCategories();
  }, [formData.type]);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      // Filtrar categorías por tipo
      const filteredCategories = data.filter(cat => cat.type === formData.type);
      setCategories(filteredCategories);
      
      // Si hay categorías disponibles, seleccionar la primera por defecto
      if (filteredCategories.length > 0 && !formData.category_id) {
        setFormData(prev => ({ ...prev, category_id: filteredCategories[0].category_id }));
      }
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.amount) newErrors.amount = 'El monto es requerido';
    else if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Ingrese un monto válido';
    }
    if (!formData.category_id) newErrors.category_id = 'Seleccione una categoría';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    try {
      if (!validateForm()) return;

      setLoading(true);
      await createTransaction({
        ...formData,
        amount: parseFloat(formData.amount),
      });

      onSuccess?.();
      onClose?.();
    } catch (error) {
      console.error('Error al crear transacción:', error);
      alert(error.toString());
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setFormData(prev => ({ ...prev, date: selectedDate }));
    }
  };

  const renderDatePicker = () => {
    if (Platform.OS === 'web') {
      return (
        <Input
          placeholder="Fecha"
          value={formData.date.toISOString().split('T')[0]}
          onChangeText={() => {}}
          leftIcon={<FontAwesome name="calendar" size={24} color={COLORS.gray} />}
          inputMode="none"
          containerStyle={styles.dateInputContainer}
          inputStyle={styles.dateInput}
          onPressIn={() => setShowDatePicker(true)}
        />
      );
    }

    return (
      <TouchableOpacity 
        style={styles.dateButton} 
        onPress={() => setShowDatePicker(true)}
      >
        <FontAwesome name="calendar" size={24} color={COLORS.primary} />
        <Text style={styles.dateButtonText}>
          {formData.date.toLocaleDateString()}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text h4 style={styles.title}>
          {formData.type === TRANSACTION_TYPES.EXPENSE ? 'Nuevo Gasto' : 'Nuevo Ingreso'}
        </Text>

        <View style={styles.typeContainer}>
          <Button
            title="Gasto"
            type={formData.type === TRANSACTION_TYPES.EXPENSE ? 'solid' : 'outline'}
            onPress={() => setFormData(prev => ({ ...prev, type: TRANSACTION_TYPES.EXPENSE, category_id: '' }))}
            containerStyle={styles.typeButton}
            buttonStyle={formData.type === TRANSACTION_TYPES.EXPENSE ? styles.selectedType : {}}
          />
          <Button
            title="Ingreso"
            type={formData.type === TRANSACTION_TYPES.INCOME ? 'solid' : 'outline'}
            onPress={() => setFormData(prev => ({ ...prev, type: TRANSACTION_TYPES.INCOME, category_id: '' }))}
            containerStyle={styles.typeButton}
            buttonStyle={formData.type === TRANSACTION_TYPES.INCOME ? styles.selectedTypeIncome : {}}
          />
        </View>

        <Input
          placeholder="Monto"
          value={formData.amount}
          onChangeText={(value) => {
            setFormData(prev => ({ ...prev, amount: value }));
            if (errors.amount) setErrors(prev => ({ ...prev, amount: null }));
          }}
          keyboardType="numeric"
          leftIcon={<FontAwesome name="dollar" size={24} color={COLORS.gray} />}
          errorMessage={errors.amount}
        />

        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Categoría</Text>
          <Picker
            selectedValue={formData.category_id}
            onValueChange={(value) => setFormData(prev => ({ ...prev, category_id: value }))}
            style={styles.picker}
          >
            {categories.map((category) => (
              <Picker.Item
                key={category.category_id}
                label={category.name}
                value={category.category_id}
              />
            ))}
          </Picker>
          {errors.category_id && (
            <Text style={styles.errorText}>{errors.category_id}</Text>
          )}
        </View>

        <Input
          placeholder="Descripción (opcional)"
          value={formData.description}
          onChangeText={(value) => setFormData(prev => ({ ...prev, description: value }))}
          multiline
          leftIcon={<FontAwesome name="pencil" size={24} color={COLORS.gray} />}
        />

        {renderDatePicker()}

        {showDatePicker && (
          <DateTimePicker
            value={formData.date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
            maximumDate={new Date()}
          />
        )}

        <View style={styles.buttonContainer}>
          <Button
            title="Cancelar"
            onPress={onClose}
            type="outline"
            containerStyle={styles.button}
          />
          <Button
            title="Guardar"
            onPress={handleSubmit}
            loading={loading}
            containerStyle={styles.button}
            buttonStyle={styles.saveButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContainer: {
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  typeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  selectedType: {
    backgroundColor: COLORS.danger,
  },
  selectedTypeIncome: {
    backgroundColor: COLORS.success,
  },
  pickerContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 5,
    marginLeft: 10,
  },
  picker: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  dateButtonText: {
    marginLeft: 10,
    fontSize: 16,
    color: COLORS.black,
  },
  dateInputContainer: {
    marginBottom: 20,
  },
  dateInput: {
    color: COLORS.black,
  },
});

export default TransactionForm; 