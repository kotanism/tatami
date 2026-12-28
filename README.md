# 畳のご案内 多言語ワンタッチ印刷

ログイン不要。33言語のA4完成版PDFを、iPhone・iPad・パソコンからすぐに印刷するための静的サイトです。

- `index.html` 一覧と印刷 / `languages.js` 言語リストと版番号 / `pdfs/` 完成版PDF
- `other.html` 一覧にない言語の自動翻訳（MyMemory 無料翻訳・未校正）
- `sw.js` 全PDFを端末に保存（2回目以降は通信なしで動作）

## PDFの差し替え・言語の追加
1. `pdfs/tatami_<コード>.pdf` を置き換える、または追加する
2. 追加のときは `languages.js` に1行足す
3. `languages.js` の `TATAMI_VERSION` の数字を増やす（増やさないと各端末は古いPDFのまま）
