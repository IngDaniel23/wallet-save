import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS, CATEGORY_ICONS } from '../config/constants';
import CategoryIcon from '../components/CategoryIcon';
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../api/categories';

const CategoryForm = ({ category, onSubmit, onClose }) => {
  const [name, setName] = useState(category?.name || '');
  const [selectedIcon, setSelectedIcon] = useState(category?.icon || CATEGORY_ICONS[0].name);
  const [selectedColor, setSelectedColor] = useState(category?.color || COLORS.primary);
  const [type, setType] = useState(category?.type || 'expense');

  const colors = [
    { id: 'primary', color: COLORS.primary },
    { id: 'secondary', color: COLORS.secondary },
    { id: 'danger', color: COLORS.danger },
    { id: 'warning', color: COLORS.warning },
    { id: 'info', color: COLORS.info },
    { id: 'purple', color: '#9C27B0' },
    { id: 'brown', color: '#795548' },
    { id: 'bluegray', color: '#607D8B' },
  ];

  const handleSubmit = () => {
    if (!name.trim()) {
      alert('El nombre es requerido');
      return;
    }

    onSubmit({
      name: name.trim(),
      icon: selectedIcon,
      color: selectedColor,
      type,
    });
  };

  const renderIconGrid = () => {
    const rows = Math.ceil(CATEGORY_ICONS.length / 4);
    return (
      <ScrollView horizontal={false} showsVerticalScrollIndicator={false}>
        <View style={styles.iconGrid}>
          {CATEGORY_ICONS.map((icon, index) => (
            <TouchableOpacity
              key={`icon-${icon.name}-${index}`}
              style={[
                styles.iconButton,
                selectedIcon === icon.name && styles.selectedIconButton,
              ]}
              onPress={() => setSelectedIcon(icon.name)}
            >
              <FontAwesome
                name={icon.name}
                size={24}
                color={selectedIcon === icon.name ? COLORS.white : COLORS.black}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  };

  const renderColorItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.colorButton,
        { backgroundColor: item.color },
        selectedColor === item.color && styles.selectedColorButton,
      ]}
      onPress={() => setSelectedColor(item.color)}
    />
  );

  return (
    <View style={styles.formContainer}>
      <Text style={styles.formLabel}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nombre de la categoría"
      />

      <Text style={styles.formLabel}>Tipo</Text>
      <View style={styles.typeContainer}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === 'expense' && styles.selectedTypeButton,
          ]}
          onPress={() => setType('expense')}
        >
          <Text
            style={[
              styles.typeButtonText,
              type === 'expense' && styles.selectedTypeButtonText,
            ]}
          >
            Gasto
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === 'income' && styles.selectedTypeButton,
          ]}
          onPress={() => setType('income')}
        >
          <Text
            style={[
              styles.typeButtonText,
              type === 'income' && styles.selectedTypeButtonText,
            ]}
          >
            Ingreso
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.formLabel}>Icono</Text>
      {renderIconGrid()}

      <Text style={styles.formLabel}>Color</Text>
      <FlatList
        data={colors}
        renderItem={renderColorItem}
        keyExtractor={item => `color-${item.id}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.colorGrid}
      />

      <View style={styles.formButtons}>
        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>
            {category ? 'Actualizar' : 'Crear'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CategoriesScreen = () => {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
      alert('Error al cargar las categorías');
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSubmit = async (categoryData) => {
    try {
      if (selectedCategory) {
        await updateCategory(selectedCategory.category_id, categoryData);
      } else {
        await createCategory(categoryData);
      }
      setShowModal(false);
      setSelectedCategory(null);
      loadCategories();
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Error al guardar la categoría');
    }
  };

  const handleDelete = async (categoryId) => {
    try {
      await deleteCategory(categoryId);
      loadCategories();
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Error al eliminar la categoría');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.categoryItem}>
      <CategoryIcon name={item.icon} color={item.color} />
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryType}>
          {item.type === 'income' ? 'Ingreso' : 'Gasto'}
        </Text>
      </View>
      <View style={styles.categoryActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => {
            setSelectedCategory(item);
            setShowModal(true);
          }}
        >
          <FontAwesome name="edit" size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.category_id)}
        >
          <FontAwesome name="trash" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.category_id.toString()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay categorías</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setSelectedCategory(null);
          setShowModal(true);
        }}
      >
        <FontAwesome name="plus" size={24} color={COLORS.white} />
      </TouchableOpacity>

      <Modal visible={showModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedCategory ? 'Editar Categoría' : 'Nueva Categoría'}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setShowModal(false);
                  setSelectedCategory(null);
                }}
              >
                <FontAwesome name="times" size={24} color={COLORS.black} />
              </TouchableOpacity>
            </View>
            <CategoryForm
              category={selectedCategory}
              onSubmit={handleSubmit}
              onClose={() => {
                setShowModal(false);
                setSelectedCategory(null);
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  categoryItem: {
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
  categoryInfo: {
    flex: 1,
    marginLeft: 10,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  categoryType: {
    fontSize: 14,
    color: COLORS.gray,
  },
  categoryActions: {
    flexDirection: 'row',
  },
  editButton: {
    padding: 5,
    marginRight: 10,
  },
  deleteButton: {
    padding: 5,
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
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
  },
  formContainer: {
    padding: 20,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
  },
  typeContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  typeButton: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 10,
  },
  selectedTypeButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeButtonText: {
    color: COLORS.black,
    fontSize: 16,
  },
  selectedTypeButtonText: {
    color: COLORS.white,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingVertical: 10,
  },
  iconButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    margin: 5,
  },
  selectedIconButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  colorGrid: {
    paddingVertical: 10,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 5,
  },
  selectedColorButton: {
    borderWidth: 3,
    borderColor: COLORS.black,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  cancelButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  submitButton: {
    flex: 1,
    padding: 15,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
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
});

export default CategoriesScreen; 