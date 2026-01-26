import FunctionCard from './card/FunctionCard';

const makePyramid = (input: string): string => {
  const num = parseInt(input, 10);

  // バリデーション
  if (isNaN(num)) {
    return 'エラー：数値を入力してください';
  }
  if (num <= 0 || num > 17) {
    return 'エラー：1 ～ 17 の範囲で入力してください';
  }

  const output = [];

  for (let i = 0; i < num; i++) {
    let row = '';
    for (let j = 0; j < num; j++) {
      // 上下左右の辺までの距離を計算
      const distFromTop = i;
      const distFromBottom = num - 1 - i;
      const distFromLeft = j;
      const distFromRight = num - 1 - j;

      // 最小距離 + 1 が数字
      const minDist = Math.min(distFromTop, distFromBottom, distFromLeft, distFromRight);
      row += (minDist + 1).toString();
    }
    output.push(row);
  }

  return output.join('\n');
};

export default function MakePyramidFunction() {
  return (
    <FunctionCard
      title="n×nのピラミッドを生成する関数"
      inputLabel="数値を入力："
      onExecute={makePyramid}
      placeholder="1～17の数値を入力してください"
    />
  );
}
