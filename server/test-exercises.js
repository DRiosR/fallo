// Test script para verificar la generación de ejercicios
function generateOptions(correctAnswer) {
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

function generateFractionExercise() {
  const numerator = Math.floor(Math.random() * 10) + 1;
  const denominator = Math.floor(Math.random() * 10) + 2;
  const answer = Math.round((numerator / denominator) * 100) / 100;
  
  return {
    id: `frac_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    question: `${numerator}/${denominator} = ?`,
    answer,
    options: generateOptions(answer),
    category: 'fracciones'
  };
}

function generateExercises(category, count = 6) {
  const exercises = [];
  
  for (let i = 0; i < count; i++) {
    let exercise;
    
    switch (category) {
      case 'fracciones':
        exercise = generateFractionExercise();
        break;
      default:
        exercise = generateFractionExercise();
    }
    
    exercise.id = `exercise_${Date.now()}_${i}`;
    exercise.category = category;
    exercises.push(exercise);
  }
  
  return exercises;
}

// Test
console.log('🧪 Testing exercise generation...');
const exercises = generateExercises('fracciones', 6);
console.log('✅ Generated exercises:', exercises.length);
console.log('✅ First exercise:', exercises[0]);
console.log('✅ All exercises:', JSON.stringify(exercises, null, 2));

