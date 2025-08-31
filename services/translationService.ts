// Servicio de traducción para ejercicios
export class TranslationService {
  private static exerciseTranslations: { [key: string]: string } = {
    // Términos comunes de ejercicios
    'stand': 'párate',
    'sit': 'siéntate',
    'lie': 'acuéstate',
    'hold': 'mantén',
    'keep': 'mantén',
    'position': 'posición',
    'slowly': 'lentamente',
    'quickly': 'rápidamente',
    'repeat': 'repite',
    'return': 'regresa',
    'starting': 'inicial',
    'starting position': 'posición inicial',
    'feet': 'pies',
    'hands': 'manos',
    'arms': 'brazos',
    'set': 'coloca',
    'bar': 'barra',
    'waist': 'cintura',
    'height': 'altura',
    'underneath': 'debajo de',
    'grab': 'agarra',
    'overhand': 'pronación',
    'grip': 'agarre',
    'slightly': 'ligeramente',
    'wider': 'más ancho',
    'shoulder-width': 'ancho de hombros',
    'apart': 'separado',
    'body': 'cuerpo',
    'heels': 'talones',
    'ground': 'suelo',
    'straight': 'recto',
    'pull': 'tira',
    'chest': 'pecho',
    'towards': 'hacia',
    'squeezing': 'apretando',
    'shoulder': 'hombro',
    'blades': 'omóplatos',
    'together': 'juntos',
    'pause': 'pausa',
    'moment': 'momento',
    'top': 'arriba',
    'then': 'luego',
    'lower': 'baja',
    'back': 'espalda',
    'down': 'abajo',
    'desired': 'deseado',
    'number': 'número',
    'repetitions': 'repeticiones',
    'step': 'paso',
    'legs': 'piernas',
    'shoulders': 'hombros',
    'knees': 'rodillas',
    'elbows': 'codos',
    'wrists': 'muñecas',
    'ankles': 'tobillos',
    'hips': 'caderas',
    'core': 'core',
    'abs': 'abdominales',
    'glutes': 'glúteos',
    
    // Acciones comunes
    'bend': 'dobla',
    'extend': 'extiende',
    'lift': 'levanta',
    'lower': 'baja',
    'raise': 'eleva',
    'pull': 'tira',
    'push': 'empuja',
    'squeeze': 'aprieta',
    'contract': 'contrae',
    'relax': 'relaja',
    'breathe': 'respira',
    'inhale': 'inhala',
    'exhale': 'exhala',
    
    // Direcciones
    'up': 'arriba',
    'down': 'abajo',
    'forward': 'hacia adelante',
    'backward': 'hacia atrás',
    'left': 'izquierda',
    'right': 'derecha',
    'straight': 'recto',
    'parallel': 'paralelo',
    'perpendicular': 'perpendicular',
    
    // Equipamiento
    'dumbbell': 'mancuerna',
    'dumbbells': 'mancuernas',
    'barbell': 'barra',
    'weight': 'peso',
    'weights': 'pesos',
    'bench': 'banco',
    'floor': 'suelo',
    'mat': 'colchoneta',
    'cable': 'cable',
    'machine': 'máquina',
    'resistance band': 'banda de resistencia',
    'kettlebell': 'pesa rusa',
    
    // Frases completas comunes
    'with your feet shoulder-width apart': 'con los pies separados al ancho de los hombros',
    'keep your back straight': 'mantén la espalda recta',
    'engage your core': 'activa tu core',
    'breathe normally': 'respira normalmente',
    'return to starting position': 'regresa a la posición inicial',
    'repeat for desired reps': 'repite las repeticiones deseadas',
    'maintain good form': 'mantén una buena forma',
    'control the movement': 'controla el movimiento',
  };

  private static bodyPartTranslations: { [key: string]: string } = {
    'back': 'espalda',
    'chest': 'pecho',
    'shoulders': 'hombros',
    'arms': 'brazos',
    'legs': 'piernas',
    'core': 'core',
    'cardio': 'cardio',
    'neck': 'cuello',
    'waist': 'cintura',
    'upper legs': 'piernas superiores',
    'lower legs': 'piernas inferiores',
    'upper arms': 'brazos superiores',
    'lower arms': 'brazos inferiores',
  };

  private static equipmentTranslations: { [key: string]: string } = {
    'body weight': 'peso corporal',
    'dumbbell': 'mancuerna',
    'barbell': 'barra',
    'cable': 'cable',
    'machine': 'máquina',
    'kettlebell': 'pesa rusa',
    'resistance band': 'banda de resistencia',
    'stability ball': 'pelota de estabilidad',
    'medicine ball': 'pelota medicinal',
    'foam roll': 'rodillo de espuma',
    'assisted': 'asistido',
    'leverage machine': 'máquina de palanca',
    'olympic barbell': 'barra olímpica',
    'ez barbell': 'barra EZ',
    'trap bar': 'barra hexagonal',
    'smith machine': 'máquina Smith',
  };

  private static muscleTranslations: { [key: string]: string } = {
    'biceps': 'bíceps',
    'triceps': 'tríceps',
    'quadriceps': 'cuádriceps',
    'hamstrings': 'isquiotibiales',
    'glutes': 'glúteos',
    'calves': 'pantorrillas',
    'lats': 'dorsales',
    'traps': 'trapecios',
    'delts': 'deltoides',
    'pecs': 'pectorales',
    'abs': 'abdominales',
    'obliques': 'oblicuos',
    'forearms': 'antebrazos',
    'upper back': 'espalda alta',
    'lower back': 'espalda baja',
    'middle back': 'espalda media',
    'serratus anterior': 'serrato anterior',
    'rhomboids': 'romboides',
    'levator scapulae': 'elevador de la escápula',
  };

  /**
   * Traduce el nombre de una parte del cuerpo al español
   */
  static translateBodyPart(bodyPart: string): string {
    const normalized = bodyPart.toLowerCase().trim();
    return this.bodyPartTranslations[normalized] || bodyPart;
  }

  /**
   * Traduce el nombre de un equipamiento al español
   */
  static translateEquipment(equipment: string): string {
    const normalized = equipment.toLowerCase().trim();
    return this.equipmentTranslations[normalized] || equipment;
  }

  /**
   * Traduce el nombre de un músculo al español
   */
  static translateMuscle(muscle: string): string {
    const normalized = muscle.toLowerCase().trim();
    return this.muscleTranslations[normalized] || muscle;
  }

  /**
   * Traduce una lista de músculos al español
   */
  static translateMuscles(muscles: string[]): string[] {
    return muscles.map(muscle => this.translateMuscle(muscle));
  }

  /**
   * Traduce las instrucciones de un ejercicio al español
   */
  static translateInstructions(instructions: string[]): string[] {
    return instructions.map(instruction => this.translateInstruction(instruction));
  }

  /**
   * Traduce una instrucción individual al español
   */
  private static translateInstruction(instruction: string): string {
    let translated = instruction;

    // Crear un mapa combinado de todas las traducciones
    const allTranslations = {
      ...this.exerciseTranslations,
      // Agregar traducciones adicionales específicas
      'at': 'a',
      'it': 'eso',
      'with': 'con',
      'an': 'un',
      'a': 'una',
      'the': 'el/la',
      'your': 'tu',
      'so': 'para que',
      'that': 'que',
      'are': 'estén',
      'is': 'esté',
      'and': 'y',
      'or': 'o',
      'by': 'por',
      'for': 'por',
      'of': 'de',
      'to': 'a',
      'in': 'en',
      'on': 'en',
      'up': 'arriba',
      'than': 'que'
    };

    // Primero traducir frases completas (más de una palabra)
    for (const [english, spanish] of Object.entries(allTranslations)) {
      if (english.includes(' ')) {
        const regex = new RegExp(english.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        translated = translated.replace(regex, spanish);
      }
    }

    // Luego traducir palabras individuales
    for (const [english, spanish] of Object.entries(allTranslations)) {
      if (!english.includes(' ')) {
        // Usar word boundaries para evitar traducciones parciales
        const regex = new RegExp(`\\b${english.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
        translated = translated.replace(regex, spanish);
      }
    }

    // Limpiar y formatear
    translated = translated
      .replace(/\s+/g, ' ') // Eliminar espacios múltiples
      .replace(/el\/la/g, 'la') // Simplificar artículos
      .trim();

    // Capitalizar la primera letra
    return translated.charAt(0).toUpperCase() + translated.slice(1);
  }

  /**
   * Traduce el nombre de un ejercicio (básico)
   */
  static translateExerciseName(name: string): string {
    let translated = name.toLowerCase();

    // Traducir palabras clave en nombres de ejercicios
    const nameTranslations: { [key: string]: string } = {
      'push up': 'flexión',
      'pull up': 'dominada',
      'squat': 'sentadilla',
      'deadlift': 'peso muerto',
      'bench press': 'press de banca',
      'shoulder press': 'press de hombros',
      'bicep curl': 'curl de bíceps',
      'tricep': 'tríceps',
      'plank': 'plancha',
      'lunge': 'zancada',
      'crunch': 'abdominal',
      'row': 'remo',
      'fly': 'aperturas',
      'raise': 'elevación',
      'extension': 'extensión',
      'curl': 'curl',
      'press': 'press',
    };

    for (const [english, spanish] of Object.entries(nameTranslations)) {
      const regex = new RegExp(english.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      translated = translated.replace(regex, spanish);
    }

    // Capitalizar cada palabra
    return translated.replace(/\b\w/g, l => l.toUpperCase());
  }
}

export default TranslationService;
