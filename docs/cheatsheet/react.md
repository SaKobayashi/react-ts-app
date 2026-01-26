# React チートシート
## 基本Hooks
### useState
state(状態)を管理する
```tsx
const [value, setValue] = useState(initialValue);
```

### useEffect
副作用を管理する
```tsx
useEffect(() => {
  // 副作用
  return () => {
    // クリーンアップ
  };
}, [deps]);
```

### useContext
コンポーネント間でデータを共有する
```tsx
```

## コンポーネントの基本
### 関数コンポーネント
```tsx
type Props = { title: string };

export function Title({ title }: Props) {
  return <h1>{title}</h1>;
}
```

### 関数コンポーネント
```tsx
type Props = { title: string };

export function Title({ title }: Props) {
  return <h1>{title}</h1>;
}
```

### イベントハンドラ
```tsx
<button onClick={() => handleClick(id)}>Click</button>
```

### 条件レンダリング
```tsx
{isLoading ? <Spinner /> : <Content />}
```

### リストレンダリング
```tsx
{items.map(item => (
  <li key={item.id}>{item.name}</li>
))}
```

### カスタムフック
```tsx
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const inc = () => setCount(c => c + 1);
  return { count, inc };
}
```

### フォーム入力
```tsx
<input value={text} onChange={e => setText(e.target.value)} />
```

### 親 → 子 Props
```tsx
<Child message="Hello" />
```

### 子 → 親 イベント
```tsx
<Child onSelect={id => setCurrent(id)} />
```
