# 📘 `typescript.md`（TypeScript チートシート）

## 基本型
```ts
let num: number = 1;
let str: string = "text";
let bool: boolean = true;
let arr: string[] = ["a", "b"];
```

## オブジェクト・型定義
```ts
type User = {
  id: number;
  name: string;
};

```
## インターフェース
```ts
interface Todo {
  id: number;
  title: string;
  done: boolean;
}
```

## 関数の型
```ts
function sum(a: number, b: number): number {
  return a + b;
}

const fn = (x: string): void => {};
```

## Union / Intersection
```ts
type ID = number | string;
type WithTimestamp = { createdAt: Date } & User;
```

## Optional / Nullable
```ts
type User = {
  name?: string;
  age: number | null;
};
```

## 型推論を活かす書き方
```ts
const user = {
  name: "A",
  age: 20,
} as const;
```

## Generics
```ts
function wrap<T>(value: T): T[] {
  return [value];
}
```

## Utility Types
```ts
Partial<T>
Pick<T, K>
Omit<T, K>
ReturnType<T>
Readonly<T>
```

## Generics
```ts
```
## Generics
```ts
```
## Generics
```ts
```
## Generics
```ts
```
## Generics
```ts
```
## Generics
```ts
```
