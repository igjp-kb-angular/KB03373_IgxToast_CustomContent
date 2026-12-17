# IgxToast に任意の要素を表示する。

IgxToast のメッセージに、アイコンと文字列を組み合わせた任意の要素を表示するサンプルです。
`igx-toast` の子要素として `igx-icon` と文字列を記述すると、それらがそのまま Toast の内容として表示されます。
画面のボタンで、Toast の表示と非表示を切り替えられます。

詳しい解説は、KB 記事「[IgxToast に任意の要素を表示する。](https://kb.jp.infragistics.com/?p=3373)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-toast` の中に `igx-icon` と文字列を配置し、ボタンのクリックで `toggle()` を呼び出しています。
- [src/app/home/home.ts](src/app/home/home.ts): `IgxToastComponent` と `IgxIconComponent` を、スタンドアロンコンポーネントの `imports` に指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
