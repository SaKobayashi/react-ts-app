# コンポーネントの基本構造

## 1. Import
```
import { useState } from "react";
import styles from "./Counter.module.css";
```
・例
- Hooks
- 子コンポーネント
- CSS / assets
- ライブラリ
- ユーティリティ関数

## 2. Props（必要に応じて）
```
type CounterProps = {
  initial?: number;
};
```

## 3. コンポーネント本体（状態・ロジック）
```
const Counter = ({ initial = 0 }: CounterProps) => {
  const [count, setCount] = useState(initial);
```

## 4. イベントハンドラ（関数）
```
const handleIncrement = () => setCount((c) => c + 1);
const handleDecrement = () => setCount((c) => c - 1);
```

## 5. UI（JSX）
```
return (
<div className={styles.counter}>
    <h3>Count: {count}</h3>
    <button onClick={handleDecrement}>-</button>
    <button onClick={handleIncrement}>+</button>
</div>
);
```

## 6. export
```
export default Counter;
```

## 例
```
// 1. import
import { useState } from "react";
import styles from "./Counter.module.css";

// 2. Props（必要なら）
type CounterProps = {
  initial?: number;
};

// 3. コンポーネント本体
const Counter = ({ initial = 0 }: CounterProps) => {
  const [count, setCount] = useState(initial);

  // 4. イベントハンドラ
  const handleIncrement = () => setCount((c) => c + 1);
  const handleDecrement = () => setCount((c) => c - 1);

  // 5. UI（JSX）
  return (
    <div className={styles.counter}>
      <h3>Count: {count}</h3>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleIncrement}>+</button>
    </div>
  );
};

// 6. export
export default Counter;
```

## 1つのコンポーネントに“書いてもいいもの”

- 内部でしか使わないユーティリティ関数
- 軽い状態管理（useState）
- 軽い副作用（useEffect）
- 軽いロジック
- 軽い UI
- そのコンポーネント専用のスタイル

## 1つのコンポーネントに “書きすぎてはいけないもの”

- 長すぎるロジック
    - 30行を超えたらhooksに分離することを検討する
- 複数の責務をもつUI
    - 1コンポーネント ＝ 1役割 がふさわしい
- 大量の useEffect
- API通信
    - React Query などの hooks に分ける
- 大量の useState
    - useReducer or カスタムフックへ

