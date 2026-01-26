import MultiInputFunctionCard from './card/MultiInputFunctionCard';

const makeAsteriskSquare = (inputs: string[]): string => {
  const x = parseInt(inputs[0], 10);
  const y = parseInt(inputs[1], 10);

  // バリデーション
  if (isNaN(x) || isNaN(y)) {
    return 'エラー：両方に数値を入力してください';
  }
  if (x <= 0 || y <= 0) {
    return 'エラー：1以上の数値を入力してください';
  }

  const lines: string[] = [];
  for (let i = 0; i < y; i++) {
    lines.push('*'.repeat(x));
  }

  return lines.join('\n');
};

export default function MakeAsteriskSquare() {
  return (
    <MultiInputFunctionCard
      title="横X、縦Yのアスタリスクでできた四角を作る関数"
      inputFields={[
        { label: '横：', placeholder: '数値を入力' },
        { label: '縦：', placeholder: '数値を入力' },
      ]}
      onExecute={makeAsteriskSquare}
    />
  );
}
