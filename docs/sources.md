# 字庫與音訊來源

## 選字

`words.js` 收錄兩組不重複的英文拼字，各 1,000 個。使用 [wordfreq 3.1.1](https://github.com/rspeer/wordfreq) 英文高頻候選詞前 30,000 筆，搭配 [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict)（Python `cmudict` 1.1.3）查詢美式讀音。

保留 4–14 個英文字母、至少雙音節且有主重音的詞。先選家庭、飲食、校園、動物、交通、運動等主題，再依詞頻補足。篩除一批不適齡字詞、專有名詞和多讀音詞，依字典第一組音素排除完全同音的重複項目。這是常用字練習選集，不是教育部指定字表，也不是按詞頻原樣取前 2,000 名；後段含進階抽象詞。

| 每組題號 | 音節數 | 題數 |
| --- | --- | ---: |
| 1–630 | 2 | 630 |
| 631–915 | 3 | 285 |
| 916–1,000 | 4 以上 | 85 |

按音節分層後交錯分配到兩組，組內依音節數、字長區間排列。每筆為 `[拼字, 重音碼]`，母音標記 `1` 為主重音、`2` 為次重音、`0` 為非重音。例：`banana` 的 `010` 表示第二音節最重。不同口音或語速可能改變音節數。重音任務另挑出 20 個主重音明確的字，不新增主線題數。

## 出處與授權

- Robyn Speer (2022), [wordfreq](https://doi.org/10.5281/zenodo.7199437)。題庫中的詞頻選集經上述篩選、補選及重排，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 提供。上游資料包含 [Google Books Ngrams](https://books.google.com/ngrams)、[Leeds](http://corpus.leeds.ac.uk/list.html)、[Wikipedia](https://www.wikipedia.org/)、[ParaCrawl](https://paracrawl.eu/)、[OpenSubtitles](https://www.opensubtitles.org/) 與 [SUBTLEX](http://crr.ugent.be/programs-data/subtitle-frequencies)。[完整上游說明](https://github.com/rspeer/wordfreq#license)。
- CMUdict 重音資料遵循隨附的 [Carnegie Mellon University 授權聲明](CMUdict-LICENSE.txt)。
- 以 [Piper en_US-ljspeech-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_US/ljspeech/medium) 合成美式英文，訓練資料為公有領域 [LJ Speech](https://keithito.com/LJ-Speech-Dataset/)。以 Praat / Parselmouth 調整句尾音高供升降調練習，再編碼為單聲道 MP3。遊戲不含模型，不需執行語音引擎。
- `audio/` 包含 2,000 個單字、12 組對比詞共 24 個音檔、12 個句子，共 2,036 個檔案。`missions.js` 收錄自編例句、翻譯和發音提示。插圖為本專案原創 SVG。
