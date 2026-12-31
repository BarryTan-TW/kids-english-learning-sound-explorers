# Sound Explorers | 音之探險隊

An offline listening and pronunciation game for advanced elementary English learners in Taiwan. The interface is in Traditional Chinese, with built-in American English audio. [繁體中文](README.md)

## Play

1. **Extract the entire ZIP** if you have one. Keep the files and folders together.
2. Open [index.html](index.html) directly in desktop Chrome. No installation, server, microphone, network connection or system voice pack is required.
3. The leaderboard appears first. Enter a nickname and press **出發去冒險** to start, or select a saved name and press **繼續** to resume.

| Mission | Questions | How to play |
| --- | ---: | --- |
| 聽音選字 · Listen and choose | 1,000 | Pick the word you hear from four options. |
| 聽音拼字 · Listen and spell | 1,000 | Tap letters or type. Tap a selected letter to remove it or use Backspace. Press 確認答案 to submit. |
| 易混淆音 · Sound contrasts | 12 | Distinguish similar words such as ship and sheep. Replay both sounds after answering. |
| 單字重音 · Word stress | 20 | Identify the strongest beat. Large dots show stressed syllables. |
| 句子語調 · Intonation | 12 | Listen for a rising or falling ending, then repeat the sentence. |

The two main word lists are distinct. Each progresses from two syllables to longer words. Choose any mission, listen at normal speed, shadow at 0.75× and repeat at normal speed.

Rounds contain up to 10 questions. A correct first attempt earns 10 points. Retry missed questions until correct, without penalties or extra points. The maximum score is 20,440. Replaying completed missions is unscored. **Scores reflect answers, not spoken pronunciation.** The game does not record you.

## Saves and troubleshooting

- Each nickname saves progress and scores separately, including unfinished spellings. Reusing a name opens the same profile. On the mission page, **重設進度** resets a profile while keeping the name. **刪除名字** deletes both. Both require confirmation.
- Use the same computer, browser profile and file location. Saves use browser `localStorage`, not the ZIP. Private browsing, clearing site data, moving the folder or browser restrictions on local files can make saves unavailable.
- If audio does not start, press **再聽一次**, unmute the tab and check that `audio/` is beside `index.html`. Mobile file preview apps may not support local web pages.

Project notes (Traditional Chinese): [Design](docs/design.md) · [Sources](docs/sources.md) · [AI tools and end-to-end checks](docs/development.md)
