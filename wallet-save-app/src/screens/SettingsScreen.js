import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ListItem, Icon } from 'react-native-elements';
import { COLORS } from '../config/constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingsScreen = ({ navigation }) => {
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const settingsOptions = [
    {
      id: 'profile',
      title: 'Perfil',
      icon: 'user',
      onPress: () => {},
    },
    {
      id: 'notifications',
      title: 'Notificaciones',
      icon: 'bell',
      onPress: () => {},
    },
    {
      id: 'export',
      title: 'Exportar Datos',
      icon: 'download',
      onPress: () => {},
    },
    {
      id: 'import',
      title: 'Importar Datos',
      icon: 'upload',
      onPress: () => {},
    },
    {
      id: 'logout',
      title: 'Cerrar Sesión',
      icon: 'sign-out',
      onPress: handleLogout,
      color: COLORS.danger,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView>
        {settingsOptions.map((item, index) => (
          <ListItem
            key={`setting-${item.id}-${index}`}
            onPress={item.onPress}
            bottomDivider
            containerStyle={[
              styles.listItem,
              index === 0 && styles.firstItem,
              index === settingsOptions.length - 1 && styles.lastItem
            ]}
          >
            <ListItem.Content style={styles.content}>
              <View style={styles.leftContent}>
                <Icon
                  name={item.icon}
                  type="font-awesome"
                  color={item.color || COLORS.black}
                  size={20}
                  containerStyle={styles.iconContainer}
                />
                <ListItem.Title style={[styles.title, { color: item.color || COLORS.black }]}>
                  {item.title}
                </ListItem.Title>
              </View>
              <Icon
                name="chevron-right"
                type="font-awesome"
                color={COLORS.gray}
                size={16}
              />
            </ListItem.Content>
          </ListItem>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listItem: {
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  firstItem: {
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: '400',
  },
});

export default SettingsScreen; 