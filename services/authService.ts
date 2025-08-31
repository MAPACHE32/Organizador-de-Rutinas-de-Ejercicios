import {
    createUserWithEmailAndPassword,
    User as FirebaseUser,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { userService } from './firebaseService';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

// Servicio de autenticación
export const authService = {
  // Registrar nuevo usuario
  async register(email: string, password: string, displayName: string): Promise<AuthUser> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Actualizar el perfil con el nombre
      await updateProfile(user, { displayName });

      // Crear el documento del usuario en Firestore
      await userService.createUser({
        email: user.email!,
        displayName,
        createdAt: new Date(),
        preferences: {
          units: 'metric',
          defaultRestTime: 60
        }
      });

      return {
        uid: user.uid,
        email: user.email,
        displayName
      };
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  },

  // Iniciar sesión
  async login(email: string, password: string): Promise<AuthUser> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName
      };
    } catch (error: any) {
      throw new Error(this.getErrorMessage(error.code));
    }
  },

  // Cerrar sesión
  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      throw new Error('Error al cerrar sesión');
    }
  },

  // Obtener usuario actual
  getCurrentUser(): FirebaseUser | null {
    return auth.currentUser;
  },

  // Escuchar cambios en el estado de autenticación
  onAuthStateChange(callback: (user: AuthUser | null) => void): () => void {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        callback({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName
        });
      } else {
        callback(null);
      }
    });
  },

  // Obtener mensajes de error en español
  getErrorMessage(errorCode: string): string {
    const errorMessages: { [key: string]: string } = {
      'auth/email-already-in-use': 'Este email ya está registrado',
      'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
      'auth/invalid-email': 'Email inválido',
      'auth/user-not-found': 'Usuario no encontrado',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde',
      'auth/network-request-failed': 'Error de conexión',
      'auth/invalid-credential': 'Credenciales inválidas'
    };

    return errorMessages[errorCode] || 'Error desconocido';
  }
};
