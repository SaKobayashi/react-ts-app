import FunctionCard from './card/FunctionCard';

const makeNumbersInArray = (input: number): number[] | string => {
  // バリデーション
  if (input < 0 || input > 100) return 'エラー：1～100までの数値を入力してください';

  const numberArray: number[] = Array.from({ length: input }, (_, i) => i + 1);
  return numberArray;
};

export default function MakeNumbersInArray() {
  return (
    <FunctionCard
      title="入力値のサイズの配列を生成し、各要素にIndex+1を格納する"
      inputLabel="配列のサイズ"
      onExecute={makeNumbersInArray}
      placeholder="数値を入力してください(1～100)"
    />
  );
}
