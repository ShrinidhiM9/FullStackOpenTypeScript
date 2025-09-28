// bmiCalculator.ts
export const calculateBmi = (heightCm: number, weightKg: number): string => {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// CLI behavior only when this file is executed directly:
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    console.log('Usage: npm run calculateBmi <height(cm)> <weight(kg)>');
    process.exit(1);
  }

  const [hStr, wStr] = args;
  const height = Number(hStr);
  const weight = Number(wStr);

  if (isNaN(height) || isNaN(weight)) {
    console.log('Provided values were not numbers.');
    process.exit(1);
  }

  console.log(calculateBmi(height, weight));
}
