# コンポーネント（Component）

コンポーネントは部品・構成要素といった意味で、Reactでは画面のボタンやヘッダー・フッターなど画面の構成要素を指す。
これらのコンポーネントを組み合わせて、ページ（UI）を作っていく。

# Props

親コンポーネントから子コンポーネントへ渡す“入力データ”。
コンポーネント間でデータ共有することができる仕組み。

# State（状態）

コンポーネントが内部で持つ“変化する値”。
ユーザー操作などで変化し、変わると自動で再レンダリングされる。
```
const [count, setCount] = useState(0);
```

# Hooks（フック）

上記のstateなど、Reactの機能を使うための仕組み。
よく使われるHooksとして、以下のようなものがある。
- useState（状態管理）
- useEffect（副作用）
- useContext（グローバルデータ利用）

# Context

状況、環境、文脈といった意味で、
Reactでは複数のコンポーネントをまたいでデータを受け渡すことができる仕組みのこと。
親→子コンポーネントに渡すデータであるpropsと違い、グローバルにデータを扱える。
アプリ内の多くのコンポーネントから必要とされるタイプのデータに使用する。
例：ログイン情報、テーマ、言語設定など

# Provider

Context や他ライブラリの設定をアプリ全体に配る仕組み。
例：
<AuthProvider>
<ThemeProvider>
<QueryClientProvider>

# Router（画面遷移）

Reactで画面遷移する仕組み。

# イベント・イベントハンドラ

ユーザー操作（クリック・変更など）を処理する仕組み。
```
<button onClick={handleClick}>Click</button>
```

# カスタムフック（Custom Hooks）

ロジックを再利用するための仕組み。

```
export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const addTodo = (text) => setTodos([...todos, text]);
  return { todos, addTodo };
};
```

# コンポーネントの分割設計

Reactはフォルダ構成が自由だが、コンポーネントを分ける際の一例を記載する。

- UI
  - pages
  - components
  - layouts
- ロジック
  - hooks
- API
  - services

# リンク集

## React公式
https://ja.react.dev/learn

