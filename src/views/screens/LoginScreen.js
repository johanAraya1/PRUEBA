import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import { useAuthController } from '../../controllers/useAuthController';
import { theme } from '../../config/theme';

/**
 * Pantalla de Login - Parte "Vista" de la arquitectura MVC
 * Permite al usuario ingresar sus credenciales para autenticarse
 */
const LoginScreen = ({ navigation }) => {
  // Estados locales para los campos de entrada
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Usar el controlador de autenticación
  const { login, isLoading, error, clearError } = useAuthController();

  /**
   * Maneja el proceso de login cuando se presiona el botón
   */
  const handleLogin = async () => {
    try {
      // Limpiar errores previos
      clearError();
      setFieldErrors({});

      // Validar campos localmente
      const errors = validateForm();
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }

      // Intentar hacer login
      const success = await login(email.trim(), password);
      
      if (success) {
        // Navegar al Dashboard si el login fue exitoso
        navigation.replace('Dashboard');
      } else {
        // El error se maneja automáticamente por el controlador
        Alert.alert('Error', error || 'No se pudo iniciar sesión');
      }
    } catch (err) {
      Alert.alert('Error', 'Ocurrió un error inesperado');
    }
  };

  /**
   * Valida los campos del formulario
   * @returns {Object} - Objeto con errores de validación
   */
  const validateForm = () => {
    const errors = {};

    if (!email.trim()) {
      errors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'El formato del email no es válido';
    }

    if (!password.trim()) {
      errors.password = 'La contraseña es requerida';
    } else if (password.length < 6) {
      errors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    return errors;
  };

  /**
   * Maneja los cambios en el campo de email
   */
  const handleEmailChange = (text) => {
    setEmail(text);
    // Limpiar error del campo si existe
    if (fieldErrors.email) {
      setFieldErrors(prev => ({ ...prev, email: null }));
    }
  };

  /**
   * Maneja los cambios en el campo de contraseña
   */
  const handlePasswordChange = (text) => {
    setPassword(text);
    // Limpiar error del campo si existe
    if (fieldErrors.password) {
      setFieldErrors(prev => ({ ...prev, password: null }));
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          {/* Título de la pantalla */}
          <Text style={styles.title}>Iniciar Sesión</Text>
          <Text style={styles.subtitle}>Ingresa tus credenciales para continuar</Text>

          {/* Campo de Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[
                styles.input,
                fieldErrors.email && styles.inputError
              ]}
              placeholder="ejemplo@correo.com"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              editable={!isLoading}
            />
            {fieldErrors.email && (
              <Text style={styles.errorText}>{fieldErrors.email}</Text>
            )}
          </View>

          {/* Campo de Contraseña */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={[
                styles.input,
                fieldErrors.password && styles.inputError
              ]}
              placeholder="Tu contraseña"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry
              autoComplete="password"
              editable={!isLoading}
            />
            {fieldErrors.password && (
              <Text style={styles.errorText}>{fieldErrors.password}</Text>
            )}
          </View>

          {/* Mensaje de error global */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Botón de Login */}
          <TouchableOpacity
            style={[
              styles.loginButton,
              isLoading && styles.loginButtonDisabled
            ]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={theme.colors.white} size="small" />
            ) : (
              <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.large,
  },
  formContainer: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.large,
    borderRadius: theme.borderRadius.medium,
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
    textAlign: 'center',
    marginBottom: theme.spacing.small,
  },
  subtitle: {
    fontSize: theme.typography.sizes.medium,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xlarge,
  },
  inputContainer: {
    marginBottom: theme.spacing.large,
  },
  label: {
    fontSize: theme.typography.sizes.medium,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.small,
    paddingHorizontal: theme.spacing.medium,
    paddingVertical: theme.spacing.medium,
    fontSize: theme.typography.sizes.medium,
    backgroundColor: theme.colors.white,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorContainer: {
    marginBottom: theme.spacing.medium,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.typography.sizes.small,
    marginTop: theme.spacing.small,
  },
  loginButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.medium,
    borderRadius: theme.borderRadius.small,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  loginButtonDisabled: {
    backgroundColor: theme.colors.disabled,
  },
  loginButtonText: {
    color: theme.colors.white,
    fontSize: theme.typography.sizes.medium,
    fontWeight: theme.typography.weights.medium,
  },
});

export default LoginScreen;