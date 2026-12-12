# oxc-node-playground

同じ TS のファイルを、Node.js 標準(型を消すだけ)と [oxc-node](https://github.com/oxc-project/oxc-node) で実行して、結果を比べるためのリポジトリです。

## 使い方

```sh
npm install
npm run compare   # src のファイルを node と oxnode で実行して、結果を表にする
```

1つずつ試すときは、次のように実行します。

```sh
node src/enum.ts
npx oxnode src/enum.ts
node --import @oxc-node/core/register src/enum.ts
```

## ファイル

| ファイル | 内容 |
| --- | --- |
| `src/types-only.ts` | 型の注釈だけ。型を消せば動く |
| `src/enum.ts` | enum |
| `src/parameter-properties.ts` | コンストラクタの引数に `public` を付けたクラス |
| `src/namespace.ts` | 実行時のコードを持つ namespace |
| `src/jsx.tsx` | JSX(React で HTML の文字列にする) |
| `src/paths.ts` | tsconfig の `paths` を使った import(`@/lib/color.ts`) |

## 結果の例

Apple M4、Node.js v26.15.0、oxc-node 1.0.4 での結果です。

| ファイル | node | oxnode |
| --- | --- | --- |
| `enum.ts` | NG: ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX | OK: 1 Green |
| `jsx.tsx` | NG: ERR_UNKNOWN_FILE_EXTENSION | OK: \<p\>hello, buri\</p\> |
| `namespace.ts` | NG: ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX | OK: hello |
| `parameter-properties.ts` | NG: ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX | OK: 3 |
| `paths.ts` | NG: ERR_MODULE_NOT_FOUND | OK: red |
| `types-only.ts` | OK: hello, buri | OK: hello, buri |

## スタックトレース

`stack/throw.ts` は、enum と parameter properties のあとで、14行目で例外を投げるファイルです。
変換で行数が変わりますが、oxc-node はインラインの source map を付けるので、スタックトレースは元の `.ts` の行を指します。

```sh
npx oxnode stack/throw.ts
# .../stack/throw.ts:14
# throw new Error("ここは14行目");
```
