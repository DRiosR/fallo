import { Exercise } from '../types/gameTypes';

export function generateExercises(category: string, count: number = 5): Exercise[] {
  const exercises: Exercise[] = [];
  
  for (let i = 0; i < count; i++) {
    let exercise: Exercise;
    
    switch (category) {
      case 'sumas':
        exercise = generateSumExercise();
        break;
      case 'restas':
        exercise = generateSubtractionExercise();
        break;
      case 'multiplicacion':
        exercise = generateMultiplicationExercise();
        break;
      case 'division':
        exercise = generateDivisionExercise();
        break;
      case 'fracciones':
        exercise = generateFractionExercise();
        break;
      case 'totalin':
        // Mezclar todas las categorías
        const categories = ['sumas', 'restas', 'multiplicacion', 'division'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        exercise = generateExercises(randomCategory, 1)[0];
        break;
      default:
        exercise = generateSumExercise();
    }
    
    exercise.id = `exercise_${Date.now()}_${i}`;
    exercise.category = category;
    exercises.push(exercise);
  }
  
  return exercises;
}

function generateSumExercise(): Exercise {
  const a = Math.floor(Math.random() * 50) + 1;
  const b = Math.floor(Math.random() * 50) + 1;
  const answer = a + b;
  
  return {
    id: '',
    question: `${a} + ${b} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'sumas'
  };
}

function generateSubtractionExercise(): Exercise {
  const a = Math.floor(Math.random() * 50) + 20;
  const b = Math.floor(Math.random() * 20) + 1;
  const answer = a - b;
  
  return {
    id: '',
    question: `${a} - ${b} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'restas'
  };
}

function generateMultiplicationExercise(): Exercise {
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 12) + 1;
  const answer = a * b;
  
  return {
    id: '',
    question: `${a} × ${b} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'multiplicacion'
  };
}

function generateDivisionExercise(): Exercise {
  const b = Math.floor(Math.random() * 10) + 2;
  const answer = Math.floor(Math.random() * 12) + 1;
  const a = b * answer;
  
  return {
    id: '',
    question: `${a} ÷ ${b} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'division'
  };
}

function generateFractionExercise(): Exercise {
  const numerator = Math.floor(Math.random() * 10) + 1;
  const denominator = Math.floor(Math.random() * 10) + 2;
  const answer = Math.round((numerator / denominator) * 100) / 100;
  
  return {
    id: '',
    question: `${numerator}/${denominator} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'fracciones'
  };
}

function generateOptions(correctAnswer: number): number[] {
  const options = [correctAnswer];
  
  // Generar opciones incorrectas
  while (options.length < 4) {
    let wrongAnswer;
    if (correctAnswer < 10) {
      wrongAnswer = correctAnswer + Math.floor(Math.random() * 10) - 5;
    } else {
      wrongAnswer = correctAnswer + Math.floor(Math.random() * 20) - 10;
    }
    
    // Asegurar que sea diferente y positivo
    if (wrongAnswer !== correctAnswer && wrongAnswer > 0 && !options.includes(wrongAnswer)) {
      options.push(wrongAnswer);
    }
  }
  
  // Mezclar las opciones
  return options.sort(() => Math.random() - 0.5);
}
