import FunctionCard from './card/FunctionCard';

const makeFibonacciNumber = (input: string): string => {
  const num = parseInt(input, 10);

  // バリデーション
  if (isNaN(num)) {
    return 'エラー：数値を入力してください';
  }
  if (num <= 0 || num > 50) {
    return 'エラー：1～50の数値を入力してください';
  }

  const fibonacci: number[] = [];

  for (let i = 0; i < num; i++) {
    if (i === 0 || i === 1) {
      fibonacci.push(1);
    } else {
      fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }
  }

  return fibonacci.join(', ');
};

export default function MakeFibonacciNumber() {
  return (
    <FunctionCard
      title="フィボナッチ数列を生成する関数"
      inputLabel="数値を入力："
      onExecute={makeFibonacciNumber}
      placeholder="長さを入力してください（1～50）"
    />
  );
}
