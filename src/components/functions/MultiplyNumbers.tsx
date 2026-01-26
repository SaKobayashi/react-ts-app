import MultiInputFunctionCard from './card/MultiInputFunctionCard';

const multiplyNumbers = (inputs: string[]): string => {
  if (inputs.length < 2) {
    return 'エラー：2つの入力値が必要です';
  }

  const num1 = parseFloat(inputs[0]);
  const num2 = parseFloat(inputs[1]);

  if (isNaN(num1) || isNaN(num2)) {
    return 'エラー：両方に数値を入力してください';
  }

  const result = num1 * num2;
  return result.toString();
};

export default function MultiplyNumbersFunction() {
  return (
    <MultiInputFunctionCard
      title="2つの数値を乗算する関数"
      inputFields={[
        { label: '入力値1：', placeholder: '数値を入力' },
        { label: '入力値2：', placeholder: '数値を入力' },
      ]}
      onExecute={multiplyNumbers}
    />
  );
}
