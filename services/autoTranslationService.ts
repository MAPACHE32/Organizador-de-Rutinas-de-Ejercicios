// Servicio de traducción automática usando APIs externas
export class AutoTranslationService {
  // LibreTranslate - API gratuita y open source
  private static readonly LIBRE_TRANSLATE_URL = 'https://libretranslate.de/translate';
  
  // Microsoft Translator - API gratuita hasta 2M caracteres/mes
  private static readonly MICROSOFT_TRANSLATOR_URL = 'https://api.cognitive.microsofttranslator.com/translate';
  
  // Cache para evitar traducciones repetidas
  private static translationCache: Map<string, string> = new Map();

  /**
   * Traduce texto usando LibreTranslate (gratuito)
   */
  static async translateWithLibre(text: string, fromLang: string = 'en', toLang: string = 'es'): Promise<string> {
    // Verificar cache primero
    const cacheKey = `${text}_${fromLang}_${toLang}`;
    if (this.translationCache.has(cacheKey)) {
      return this.translationCache.get(cacheKey)!;
    }

    try {
      const response = await fetch(this.LIBRE_TRANSLATE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          q: text,
          source: fromLang,
          target: toLang,
          format: 'text'
        })
      });

      if (!response.ok) {
        throw new Error(`LibreTranslate error: ${response.status}`);
      }

      const data = await response.json();
      const translatedText = data.translatedText;
      
      // Guardar en cache
      this.translationCache.set(cacheKey, translatedText);
      
      return translatedText;
    } catch (error) {
      console.error('Error with LibreTranslate:', error);
      return text; // Devolver texto original si falla
    }
  }

  /**
   * Traduce una lista de instrucciones
   */
  static async translateInstructions(instructions: string[]): Promise<string[]> {
    const translatedInstructions: string[] = [];
    
    for (const instruction of instructions) {
      try {
        const translated = await this.translateWithLibre(instruction);
        translatedInstructions.push(translated);
        
        // Pequeña pausa para no sobrecargar la API
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        console.error('Error translating instruction:', error);
        translatedInstructions.push(instruction); // Usar original si falla
      }
    }
    
    return translatedInstructions;
  }

  /**
   * Traduce texto con fallback a diccionario local
   */
  static async translateWithFallback(text: string): Promise<string> {
    try {
      // Intentar traducción automática primero
      const autoTranslated = await this.translateWithLibre(text);
      
      // Si la traducción automática devuelve el mismo texto, usar diccionario local
      if (autoTranslated === text) {
        return this.translateWithLocalDictionary(text);
      }
      
      return autoTranslated;
    } catch (error) {
      console.error('Auto translation failed, using local dictionary:', error);
      return this.translateWithLocalDictionary(text);
    }
  }

  /**
   * Traducción usando diccionario local como fallback
   */
  private static translateWithLocalDictionary(text: string): string {
    const localTranslations: { [key: string]: string } = {
      // Términos más comunes
      'set': 'coloca',
      'bar': 'barra',
      'waist': 'cintura',
      'height': 'altura',
      'underneath': 'debajo de',
      'grab': 'agarra',
      'grip': 'agarre',
      'pull': 'tira',
      'push': 'empuja',
      'chest': 'pecho',
      'back': 'espalda',
      'arms': 'brazos',
      'legs': 'piernas',
      'shoulders': 'hombros',
      'position': 'posición',
      'slowly': 'lentamente',
      'repeat': 'repite',
      'hold': 'mantén',
      'body': 'cuerpo',
      'straight': 'recto',
      'bend': 'dobla',
      'extend': 'extiende',
      'lift': 'levanta',
      'lower': 'baja',
      'up': 'arriba',
      'down': 'abajo',
      'step': 'paso'
    };

    let translated = text.toLowerCase();
    
    // Traducir palabras conocidas
    for (const [english, spanish] of Object.entries(localTranslations)) {
      const regex = new RegExp(`\\b${english}\\b`, 'gi');
      translated = translated.replace(regex, spanish);
    }
    
    // Capitalizar primera letra
    return translated.charAt(0).toUpperCase() + translated.slice(1);
  }

  /**
   * Traduce nombre de ejercicio
   */
  static async translateExerciseName(name: string): Promise<string> {
    return await this.translateWithFallback(name);
  }

  /**
   * Traduce parte del cuerpo
   */
  static async translateBodyPart(bodyPart: string): Promise<string> {
    const bodyPartTranslations: { [key: string]: string } = {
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

    const normalized = bodyPart.toLowerCase().trim();
    return bodyPartTranslations[normalized] || await this.translateWithFallback(bodyPart);
  }

  /**
   * Traduce equipamiento
   */
  static async translateEquipment(equipment: string): Promise<string> {
    const equipmentTranslations: { [key: string]: string } = {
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
    };

    const normalized = equipment.toLowerCase().trim();
    return equipmentTranslations[normalized] || await this.translateWithFallback(equipment);
  }

  /**
   * Traduce músculo
   */
  static async translateMuscle(muscle: string): Promise<string> {
    const muscleTranslations: { [key: string]: string } = {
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
    };

    const normalized = muscle.toLowerCase().trim();
    return muscleTranslations[normalized] || await this.translateWithFallback(muscle);
  }

  /**
   * Traduce lista de músculos
   */
  static async translateMuscles(muscles: string[]): Promise<string[]> {
    const translatedMuscles: string[] = [];
    
    for (const muscle of muscles) {
      const translated = await this.translateMuscle(muscle);
      translatedMuscles.push(translated);
    }
    
    return translatedMuscles;
  }

  /**
   * Limpia el cache de traducciones
   */
  static clearCache(): void {
    this.translationCache.clear();
  }

  /**
   * Obtiene estadísticas del cache
   */
  static getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.translationCache.size,
      keys: Array.from(this.translationCache.keys())
    };
  }
}

export default AutoTranslationService;
