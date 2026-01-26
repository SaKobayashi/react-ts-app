import DoubleValueFunction from '../components/functions/DoubleValueFunction';
import MakePyramidFunction from '../components/functions/MakePyramid';
import MultiplyNumbersFunction from '../components/functions/MultiplyNumbers';
import DisplayConsoleLog from '../components/functions/DisplayConsoleLog';
import MakeFibonacciNumber from '../components/functions/MakeFibonacciNumber';
import MakeNumbersInArray from '../components/functions/MakeNumbersInArray';
import MakeAsteriskSquare from '../components/functions/MakeAsteriskSquare';
import MeasureTime from '../components/functions/MeasureTime';

export default function Functions() {
  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>関数テストページ</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>様々な関数を試すことができます。</p>

      <DoubleValueFunction />
      <MakePyramidFunction />
      <MultiplyNumbersFunction />
      <DisplayConsoleLog />
      <MakeFibonacciNumber />
      <MakeNumbersInArray />
      <MakeAsteriskSquare />
      <MeasureTime />
    </div>
  );
}
