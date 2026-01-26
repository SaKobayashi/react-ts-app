import FunctionCard from './card/FunctionCard';

const doubleValue = (input: string): string => {
  const num = parseFloat(input);
  if (isNaN(num)) {
    return 'エラー：数値を入力してください';
  }
  return (num * 2).toString();
};

export default function DoubleValueFunction() {
  return (
    <FunctionCard
      title="入力値を2倍する関数"
      inputLabel="数値を入力："
      onExecute={doubleValue}
      placeholder="数値を入力してください"
    />
  );
}
