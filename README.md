# FitnesProyecto - Aplicación de Fitness
[![Captura-de-pantalla-2025-08-31-122729.png](https://i.postimg.cc/MGQ7T9CW/Captura-de-pantalla-2025-08-31-122729.png)](https://postimg.cc/QBj9YJNP)
Una aplicación completa de fitness desarrollada con **Expo React Native** que permite a los usuarios crear rutinas personalizadas, realizar entrenamientos guiados y hacer seguimiento de su progreso.

## Tecnologías Utilizadas

- **Expo Router** - Navegación basada en archivos
- **React Native** - Framework multiplataforma
- **TypeScript** - Tipado estático
- **Firebase** - Backend y autenticación
- **Firestore** - Base de datos NoSQL
- **ExerciseDB API** - Biblioteca de ejercicios
- **Expo Linear Gradient** - Gradientes visuales

## Estructura del Proyecto

```
FitnesProyecto/
├── app/                          # Navegación principal (Expo Router)
│   ├── (tabs)/                   # Navegación por pestañas
│   │   ├── _layout.tsx          # Layout de pestañas
│   │   ├── index.tsx            # Pantalla principal (Dashboard)
│   │   └── explore.tsx          # Pantalla de exploración
│   ├── _layout.tsx              # Layout raíz de la app
│   └── +not-found.tsx           # Pantalla 404
│
├── components/                   # Componentes reutilizables
│   ├── auth/                    # Autenticación
│   │   ├── AuthContainer.tsx    # Contenedor principal de auth
│   │   ├── LoginScreen.tsx      # Pantalla de login
│   │   └── RegisterScreen.tsx   # Pantalla de registro
│   │
│   ├── dashboard/               # Dashboard principal
│   │   ├── Dashboard.tsx        # Componente principal del dashboard
│   │   ├── DashboardHeader.tsx  # Header con saludo y stats
│   │   ├── QuickActions.tsx     # Botones de acciones rápidas
│   │   └── RecentActivity.tsx   # Actividad reciente
│   │
│   ├── exercises/               # Biblioteca de ejercicios
│   │   └── ExerciseLibrary.tsx  # Explorador de ejercicios
│   │
│   ├── routines/                # Gestión de rutinas
│   │   ├── RoutineManager.tsx   # Gestor principal de rutinas
│   │   ├── CreateRoutineForm.tsx # Formulario de creación
│   │   ├── EditRoutineForm.tsx  # Formulario de edición
│   │   └── RoutinesList.tsx     # Lista de rutinas
│   │
│   ├── workout/                 # Sesiones de entrenamiento
│   │   └── WorkoutSession.tsx   # Sesión de entrenamiento activa
│   │
│   └── ui/                      # Componentes UI base
│       ├── Card.tsx             # Componente de tarjeta
│       ├── ThemedText.tsx       # Texto con tema
│       └── ThemedView.tsx       # Vista con tema
│
├── config/                      # Configuración
│   └── firebase.ts             # Configuración de Firebase
│
├── services/                    # Servicios y APIs
│   ├── authService.ts          # Servicio de autenticación Firebase
│   ├── mockAuthService.ts      # Servicio mock para desarrollo
│   ├── firebaseService.ts      # Servicios de Firestore
│   ├── exerciseDBService.ts    # API de ejercicios
│   └── routineService.ts       # Lógica de rutinas
│
├── types/                       # Definiciones de tipos
│   └── fitness.ts              # Tipos de la aplicación
│
├── constants/                   # Constantes
│   └── Colors.ts               # Paleta de colores
│
└── hooks/                       # Hooks personalizados
    ├── useColorScheme.ts       # Hook para tema
    └── useThemeColor.ts        # Hook para colores
```

## Funcionalidades Principales

### Autenticación
- **Registro de usuarios** con email y contraseña
- **Login seguro** con validación
- **Gestión de sesiones** persistente
- **Mock service** para desarrollo sin Firebase

### Dashboard Principal
- **Header personalizado** con saludo y avatar
- **Estadísticas rápidas** (entrenamientos, tiempo, calorías)
- **Acciones rápidas** con gradientes visuales:
  - Entrenar Ahora
  - Mis Rutinas
  - Ejercicios
  - Mi Progreso
- **Actividad reciente** con scroll horizontal

### Gestión de Rutinas
- **Crear rutinas personalizadas** con múltiples ejercicios
- **Editar rutinas existentes** 
- **Configurar series, repeticiones y descansos**
- **Eliminar rutinas** no deseadas
- **Vista previa** antes de iniciar entrenamiento

### Sesiones de Entrenamiento
- **Timer en tiempo real** con duración total
- **Progreso visual** por ejercicio y serie
- **Botones de pausa/reanudar**
- **Contador de repeticiones** interactivo
- **Descansos automáticos** entre series
- **Navegación fluida** entre ejercicios
- **Salida segura** con botón X

### Biblioteca de Ejercicios
- **Integración con ExerciseDB API**
- **Búsqueda por grupo muscular**
- **Instrucciones detalladas** en español
- **Imágenes de referencia**
- **Filtros por categoría**

## Flujo de Navegación

```
AuthContainer
    ├── LoginScreen / RegisterScreen
    └── Dashboard (después del login)
        ├── QuickActions
        │   ├── "Entrenar Ahora" → RoutineManager
        │   ├── "Mis Rutinas" → RoutineManager
        │   ├── "Ejercicios" → ExerciseLibrary
        │   └── "Mi Progreso" → (Próximamente)
        │
        └── RoutineManager
            ├── RoutinesList
            ├── CreateRoutineForm
            ├── EditRoutineForm
            └── WorkoutSession (durante entrenamiento)
```

## Arquitectura de Datos

### Firebase Collections:
```
users/                    # Perfiles de usuario
├── {userId}/
    ├── email: string
    ├── displayName: string
    ├── createdAt: timestamp
    └── preferences: object

routines/                 # Rutinas de entrenamiento
├── {routineId}/
    ├── userId: string
    ├── name: string
    ├── exercises: array
    ├── createdAt: timestamp
    └── updatedAt: timestamp

exercises/                # Biblioteca de ejercicios
├── {exerciseId}/
    ├── name: string
    ├── muscleGroups: array
    ├── instructions: string
    └── category: string

workoutSessions/          # Historial de entrenamientos
├── {sessionId}/
    ├── userId: string
    ├── routineId: string
    ├── startTime: timestamp
    ├── endTime: timestamp
    └── completedExercises: array

progressRecords/          # Registros de progreso
├── {recordId}/
    ├── userId: string
    ├── exerciseId: string
    ├── weight: number
    ├── reps: number
    └── date: timestamp
```

## Sistema de UI

### Componentes Base:
- **Card.tsx** - Tarjetas con variantes (default, elevated, outlined)
- **ThemedText/View** - Componentes con soporte de temas
- **LinearGradient** - Gradientes en botones y headers

### Paleta de Colores:
```typescript
primary: '#667eea'      // Azul principal
secondary: '#764ba2'    // Púrpura secundario
success: '#4CAF50'      // Verde éxito
warning: '#FF9800'      // Naranja advertencia
error: '#F44336'        # Rojo error
```

## Configuración y Desarrollo

### Instalación:
```bash
npm install
npx expo start
```

### Variables de Entorno:
- **Firebase Config** - `config/firebase.ts`
- **ExerciseDB API Key** - `services/exerciseDBService.ts`

### Modo de Desarrollo:
La app usa `mockAuthService` por defecto para desarrollo sin Firebase. Para usar Firebase real, cambiar las importaciones en los componentes de auth.

## Próximas Funcionalidades

- [ ] **Progreso visual** con gráficos
- [ ] **Rutinas públicas** compartidas
- [ ] **Notificaciones** de entrenamiento
- [ ] **Modo offline** con sincronización
- [ ] **Integración con wearables**
- [ ] **Red social** fitness

## Compatibilidad

- iOS (nativo)
- Android (nativo)  
- Web (React Native Web)

---

**Desarrollado con ❤️ usando Expo y React Native**
