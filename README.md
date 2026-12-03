# いっしょにそだてる

ブラウザで遊べる育成ゲーム。

- `index.html` をブラウザで開くと遊べます（`chara_neko.png` / `chara_buta.png` を同じフォルダに置く）。
- GitHub Pages で公開すると、スマホのホーム画面に追加してアプリのように使えます（`manifest.webmanifest` / `sw.js`）。
- データはすべてブラウザの localStorage に保存されます。

## きせかえ（全身）の ふくを ふやす

1. キャラの絵と **おなじ ならび・おなじ 大きさ** で、ふくを きた 絵を 1まい かく
   - 3列×2段（上：ねる / ふつう / よろこぶ、下：かなしむ / おこる / たべる）
   - いまの キャラ画像は 1536×1024
2. `outfit_neko_seifuku.png` のような 名前で `index.html` と おなじ フォルダに おく
3. `index.html` の `const OUTFITS = [` の 中に 1行 たす

```js
{ id: 'seifuku', chara: 'neko', name: 'せいふく', price: 80, img: 'outfit_neko_seifuku.png' },
```

- `chara` は 猫の子なら `neko`、豚の子なら `buta`
- `id` は ほかの ふくと かぶらない 英数字
- おみせの「きせかえ」タブに ならんで、買うと きがえられる（写真モードにも はんえい）
