import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useAuthController } from '../../controllers/useAuthController';
import { theme } from '../../config/theme';

/**
 * Pantalla de Dashboard - Vista principal después del login exitoso
 * Actualmente es una pantalla en blanco como se solicitó
 */
const DashboardScreen = ({ navigation }) => {
  // Usar el controlador para acceder a datos del usuario y función de logout
  const { user, logout } = useAuthController();

  /**
   * Maneja el proceso de logout
   */
  const handleLogout = async () => {
    try {
      const success = await logout();
      if (success) {
        // Navegar de vuelta al Login
        navigation.replace('Login');
      }
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Encabezado de bienvenida */}
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.welcomeText}>
            ¡Bienvenido{user?.name ? ` ${user.name}` : ''}!
          </Text>
          {user?.email && (
            <Text style={styles.emailText}>{user.email}</Text>
          )}
        </View>

        {/* Área principal - En blanco como se solicitó */}
        <View style={styles.mainContent}>
          <Text style={styles.placeholderText}>
            Contenido del dashboard aquí
          </Text>
        </View>

        {/* Botón de logout */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.large,
    paddingVertical: theme.spacing.medium,
  },
  header: {
    alignItems: 'center',
    paddingVertical: theme.spacing.large,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.large,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: theme.typography.sizes.xlarge,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  welcomeText: {
    fontSize: theme.typography.sizes.large,
    color: theme.colors.primary,
    fontWeight: theme.typography.weights.medium,
    marginBottom: theme.spacing.small,
  },
  emailText: {
    fontSize: theme.typography.sizes.medium,
    color: theme.colors.textSecondary,
  },
  mainContent: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.large,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  placeholderText: {
    fontSize: theme.typography.sizes.medium,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  footer: {
    paddingTop: theme.spacing.large,
  },
  logoutButton: {
    backgroundColor: theme.colors.error,
    paddingVertical: theme.spacing.medium,
    paddingHorizontal: theme.spacing.large,
    borderRadius: theme.borderRadius.small,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: theme.colors.white,
    fontSize: theme.typography.sizes.medium,
    fontWeight: theme.typography.weights.medium,
  },
});

export default DashboardScreen;