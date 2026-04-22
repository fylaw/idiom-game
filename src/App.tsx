import React, { useState, useCallback } from "react";
import "./App.css";

import { pinyin } from "pinyin-pro";
import { Tile, Tune, WordInfo } from "./Tile";

import { decrypt, doCopy, encrypt } from "./Utils";
import { Popover } from "./Popover";
import { getRandomIdiom } from "./Idioms";

// 最大猜测次数
const MAX_STEPS = 10;
// 显示剩余次数的起始步数
const SHOW_REMAINING_STEPS = 5;

// 注意,最后一个v是轻声,比如苜蓿的发音
const yuanyin = "āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜü";
const _yuanyin = "aaaaooooeeeeiiiiuuuuuuuuu";

const App: React.FC = () => {
  const getInitialIdiom = () => {
    let qIndex = window.location.href.indexOf("q=");
    if (qIndex !== -1) {
      let q = window.location.href.substring(qIndex + 2);
      return decrypt(q) || getRandomIdiom();
    }
    return getRandomIdiom();
  };

  const [idiom, setIdiom] = useState<string>(getInitialIdiom);
  const [idiomWordInfo, setIdiomWordInfo] = useState(() => pinyin(idiom, { type: "all" }));

  const restartGame = useCallback(() => {
    const newIdiom = getRandomIdiom();
    setIdiom(newIdiom);
    setIdiomWordInfo(pinyin(newIdiom, { type: "all" }));
    setCurrentInput("");
    setCurrentIdiom("");
    setInputDone(false);
    setCurrentChinese([{}, {}, {}, {}]);
    setRevealedChinese([]);
    setWin(false);
    setSteps(0);
    setStartTime(-1);
    setTimeUsed("");
    setGameOver(false);
  }, []);

  const [currentInput, setCurrentInput] = useState<string>();
  const [currentIdiom, setCurrentIdiom] = useState<string>("");
  const [inputDone, setInputDone] = useState<boolean>(false);
  const [currentChinese, setCurrentChinese] = useState<Partial<WordInfo>[]>([
    {},
    {},
    {},
    {},
  ]);
  const [revealedChinese, setRevealedChinese] = useState<WordInfo[][]>([]);

  const [win, setWin] = useState<boolean>(false);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [steps, setSteps] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(-1);
  const [timeUsed, setTimeUsed] = useState<string>("");

  const [showShare, setShowShare] = useState<boolean>(false);
  const [showHelp, setShowHelp] = useState<boolean>(false);

  const [shareContent, setShareContent] = useState<string>("");
  const [shareContentCopyed, setShareContentCopyed] = useState<boolean>(false);

  // 处理输入变化的函数
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let v = event.target.value;
    setCurrentInput(v);
    // 如果需要，可以在这里调用props.onChange并将inputValue传递出去
    // props.onChange?.(event.target.value);

    let characters = "";
    let count = 0;
    for (let char of v) {
      let code = char.charCodeAt(0);
      if (code > 256 && code < 99999) {
        // 汉字
        characters += char;
        count++;
      }
      if (count >= 4) {
        break;
      }
    }
    setCurrentIdiom(characters);
    setInputDone(count >= 4);

    let _currentChinese: WordInfo[] = [{}, {}, {}, {}];
    let wIndex = 0;
    pinyin(characters, { type: "all" }).forEach((e) => {
      let wordInfo: WordInfo = {
        word: e.origin,
        wordState: "none",
        initial: e.initial,
        initialState: "none",
        final: e.final,
        finalHead: e.finalHead,
        finalBody: e.finalBody ? _yuanyin[yuanyin.indexOf(e.finalBody)] ?? e.finalBody : e.finalBody,
        finalTail: e.finalTail,
        finalState: "none",
        num: e.num as Tune,
        numState: "none",
      };
      _currentChinese[wIndex++] = wordInfo;
    });

    setCurrentChinese(_currentChinese);
  };

  // 处理按钮点击事件
  const handleClick = () => {
    if (steps >= MAX_STEPS) return;

    if (startTime === -1) {
      setStartTime(new Date().getTime());
    }

    // word, initial, final, num
    let matchState = [
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false],
    ];

    let matchState2 = [
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false],
      [false, false, false, false],
    ];

    // 先检查完全匹配的
    for (let index = 0; index < currentChinese.length; index++) {
      let wi = currentChinese[index];
      if (!wi.word) break;

      let idiom = idiomWordInfo[index];
      // let m1 = matchState[index];
      // let m2 = matchState2[index];

      if (idiom.origin === wi.word) {
        wi.wordState = "ok";
        wi.initialState = "ok";
        wi.finalState = "ok";
        wi.numState = "ok";
        matchState[index] = [true, true, true, true];
        matchState2[index] = [true, true, true, true];
        continue;
      }
      if (idiom.initial === wi.initial) {
        wi.initialState = "ok";
        matchState[index][1] = true;
        matchState2[index][1] = true;
      }
      if (idiom.final === wi.final) {
        wi.finalState = "ok";
        matchState[index][2] = true;
        matchState2[index][2] = true;
      }
      if (idiom.num === (wi.num as number)) {
        wi.numState = "ok";
        matchState[index][3] = true;
        matchState2[index][3] = true;
      }
    }

    // 再检查mis的
    for (let index = 0; index < currentChinese.length; index++) {
      let wi = currentChinese[index];
      if (!wi.word) break;
      if (matchState[index][0]) continue;

      let m1 = matchState[index];

      for (let k = 0; k < currentChinese.length; k++) {
        if (k === index) continue;

        let idiom = idiomWordInfo[k];
        let m2 = matchState2[k];

        if (!m1[0] && !m2[0] && idiom.origin === wi.word) {
          wi.wordState = "mis";
          m1[0] = true;
          m2[0] = true;
        }
        if (!m1[1] && !m2[1] && idiom.initial === wi.initial) {
          wi.initialState = "mis";
          m1[1] = true;
          m2[1] = true;
        }
        if (!m1[2] && !m2[2] && idiom.final === wi.final) {
          wi.finalState = "mis";
          m1[2] = true;
          m2[2] = true;
        }
        if (!m1[3] && !m2[3] && idiom.num === (wi.num as number)) {
          wi.numState = "mis";
          m1[3] = true;
          m2[3] = true;
        }
      }
    }

    setRevealedChinese([...revealedChinese, currentChinese as WordInfo[]]);

    setCurrentChinese([{}, {}, {}, {}]);

    setCurrentInput("");
    setInputDone(false);

    setSteps(steps + 1);
    const isWin = idiom === currentIdiom;
    setWin(isWin);

    if (isWin) {
      setTimeUsed(showTimeUsed(startTime, new Date().getTime()));
      setGameOver(true);
    } else if (steps + 1 >= MAX_STEPS) {
      setGameOver(true);
    }
  };

  //
  const showTimeUsed = (startTime: number, endTime: number) => {
    let duration = endTime - startTime;
    const hours = Math.floor(duration / 3600000);
    const minutes = Math.floor((duration % 3600000) / 60000);
    const seconds = Math.floor((duration % 60000) / 1000);

    let content = "";
    if (hours > 0) {
      content += `${hours}小时`;
    }
    if (minutes > 0) {
      content += `${minutes}分钟`;
    }
    content += `${seconds}秒`;

    return content;
  };

  const handleShare = async () => {
    try {
      let url = window.location.href;
      let index = url.indexOf("?");
      if (index !== -1) {
        url = url.substring(0, index);
      }
      url += "?q=" + encrypt(shareContent);
      await doCopy(url);
      setShareContentCopyed(true);
    } catch (err) {
      console.error("复制到剪贴板失败:", err);
      setShareContentCopyed(false);
    }
  };

  return (
    <main className="font-sans center gray-700 dark:gray-300 select-none">
      <nav className="border-base border-b relative">
        <div
          className="absolute ont-serif text-2xl left-0 right-0 top-0 bottom-0 z--1 tracking-2 flex"
          style={{
            backgroundImage: 'url("meishuzi.jpg")',
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        <div className="flex items-center justify-between md:max-w-md ma py4 px2">
          <div className="flex items-center">
            <button
              className="icon-btn mx2"
              onClick={() => setShowHelp(!showHelp)}
            >
              <div className="i-carbon-help"></div>
            </button>
          </div>

          <div className="flex items-center">
            <button
              className="icon-btn mx2"
              onClick={() => setShowShare(!showShare)}
            >
              <div className="i-carbon-share"></div>
            </button>
          </div>
        </div>
      </nav>

      <div className="p4">
        <div>
          <div className="flex flex-col pt4 items-center">
            {revealedChinese?.map((row, rowIndex) => {
              return (
                <div className="flex " key={rowIndex}>
                  {row.map((t, tileIndex) => {
                    const delay = tileIndex * 300;
                    return <Tile revealed wordInfo={t} delay={delay} />;
                  })}
                </div>
              );
            })}

            <div className="flex" style={{ display: win ? "none" : "" }}>
              {currentChinese.map((e, index) => {
                return <Tile key={index} wordInfo={e as WordInfo} />;
              })}
            </div>

            <div style={{ marginTop: ".25rem" }}></div>

            <div
              className="flex flex-col gap-2 items-center"
              style={{ display: gameOver ? "none" : "" }}
            >
              <div className="relative  border-2 border-base rounded-0">
                <input
                  className="bg-transparent w-86 p3 outline-none text-center"
                  type="text"
                  autoComplete="false"
                  placeholder="输入四字成语..."
                  value={currentInput}
                  onChange={handleInputChange}
                  onKeyDown={(evt) => {
                    if (evt.key === "Enter" && inputDone) handleClick();
                  }}
                />
              </div>
              <button
                className="mt3 btn"
                style={{
                  paddingLeft: "1.5rem",
                  paddingRight: "1.5rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                }}
                disabled={!inputDone}
                onClick={handleClick}
              >
                确 定
              </button>
              <div
                className="op50"
                style={{ display: steps < SHOW_REMAINING_STEPS || steps > MAX_STEPS ? "none" : "" }}
              >
                剩余 {MAX_STEPS - steps} 次机会
              </div>
            </div>

            <div style={{ display: gameOver ? "" : "none" }}>
              <div className="op50 my1 text-sm ws-nowrap text-center">
                {win ? `${steps}步 · ${timeUsed}` : `正确答案是: ${idiom}`}
              </div>
              <button
                className="mt3 btn"
                style={{
                  paddingLeft: "1.5rem",
                  paddingRight: "1.5rem",
                  paddingTop: ".5rem",
                  paddingBottom: ".5rem",
                }}
                onClick={restartGame}
              >
                重新开始
              </button>
            </div>
          </div>
        </div>
      </div>

      <Popover show={showHelp}>
        <div
          style={{
            paddingLeft: "1.25rem",
            paddingRight: "1.25rem",
            paddingTop: "2.5rem",
            paddingBottom: "2.5rem",
            alignItems: "center",
          }}
          className="flex flex-col gap-2 relative"
        >
          <div
            className="absolute top-4 right-4"
            style={{ display: "flex", gap: "0.75rem" }}
          >
            <button className="icon-btn" onClick={() => setShowHelp(!showHelp)}>
              <div className="i-carbon-close"></div>
            </button>
          </div>
          <p className="text-xl font-serif mb4">
            <b>游戏规则</b>
          </p>
          <p>每次猜测后，汉字与拼音的颜色将会标识其与正确答案的区别。</p>
          <div className="h-1px w-10 border-b border-base  m4"></div>
          <div
            style={{
              display: "flex",
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            }}
          >
            <Tile
              wordInfo={{
                word: "班",
                initial: "b",
                finalBody: "a",
                finalTail: "n",
                num: 1,
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "门",
                wordState: "ok",
                initial: "m",
                initialState: "ok",
                finalBody: "e",
                finalTail: "n",
                finalState: "ok",
                num: 2,
                numState: "ok",
              }}
            />
            <Tile
              wordInfo={{
                word: "弄",
                initial: "n",
                finalBody: "o",
                finalTail: "ng",
                num: 4,
              }}
            />
            <Tile
              wordInfo={{
                word: "斧",
                initial: "f",
                finalBody: "u",
                num: 3,
              }}
            />
          </div>
          <p>
            第二个字 <b className="text-ok">门</b>{" "}
            为青色，表示其出现在答案中且在正确的位置。
          </p>
          <div className="h-1px w-10 border-b border-base  m4"></div>

          <div
            style={{
              display: "flex",
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            }}
          >
            <Tile
              revealed
              wordInfo={{
                word: "水",
                wordState: "mis",
                initial: "sh",
                initialState: "mis",
                finalHead: "u",
                finalBody: "i",
                finalState: "mis",
                num: 3,
                numState: "mis",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "落",
                initial: "l",
                finalHead: "u",
                finalBody: "o",
                num: 4,
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "石",
                initial: "sh",
                finalBody: "i",
                finalState: "ok",
                num: 2,
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "出",
                initial: "ch",
                finalBody: "u",
                finalState: "none",
                num: 1,
                numState: "mis",
              }}
            />
          </div>
          <p>
            第一个字 <b className="text-mis">水</b>{" "}
            为橙色，表示其出现在答案中，但并不是第一个字。
          </p>
          <div className="h-1px w-10 border-b border-base  m4"></div>

          <div
            style={{
              display: "flex",
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            }}
          >
            <Tile
              revealed
              wordInfo={{
                word: "巧",
                wordState: "none",
                initial: "q",
                initialState: "ok",
                finalHead: "i",
                finalBody: "a",
                finalTail: "o",
                finalState: "ok",
                num: 3,
                numState: "none",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "夺",
                initial: "d",
                finalHead: "u",
                finalBody: "o",
                finalState: "mis",
                num: 2,
                numState: "mis",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "天",
                initial: "t",
                initialState: "ok",
                finalHead: "i",
                finalBody: "a",
                finalTail: "n",
                num: 1,
                numState: "ok",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "工",
                initial: "g",
                finalBody: "o",
                finalTail: "ng",
                num: 1,
                numState: "mis",
              }}
            />
          </div>
          <p className="max-w-130">
            每个格子的 <b>汉字、声母、韵母、声调</b> 都会独立进行颜色的指示。
            例如，第一个 <b className="op50">巧</b> 汉字为灰色，而其 声母 与
            韵母 均为青色，代表该位置的正确答案为其同音字但非{" "}
            <b className="op50">巧</b> 字本身。 同理，第二个字中韵母{" "}
            <b className="text-mis">uo</b>{" "}
            为橙色，代表其韵母出现在四个字之中，但非位居第二。以此类推。
          </p>
          <div className="h-1px w-10 border-b border-base  m4"></div>

          <div
            style={{
              display: "flex",
              marginTop: "0.5rem",
              marginBottom: "0.5rem",
            }}
          >
            <Tile
              revealed
              wordInfo={{
                word: "武",
                wordState: "ok",
                initial: "w",
                initialState: "ok",
                finalBody: "u",
                finalState: "ok",
                num: 3,
                numState: "ok",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "运",
                initial: "y",
                finalBody: "u",
                finalTail: "n",
                num: 4,

                wordState: "ok",
                initialState: "ok",
                finalState: "ok",
                numState: "ok",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "昌",
                initial: "ch",
                finalBody: "a",
                finalTail: "ng",
                num: 1,

                wordState: "ok",
                initialState: "ok",
                finalState: "ok",
                numState: "ok",
              }}
            />
            <Tile
              revealed
              wordInfo={{
                word: "隆",
                initial: "l",
                finalBody: "o",
                finalTail: "ng",
                num: 2,

                wordState: "ok",
                initialState: "ok",
                finalState: "ok",
                numState: "ok",
              }}
            />
          </div>
          <p>当四个格子都为青色时，你便赢得了游戏！</p>
        </div>
      </Popover>
      <Popover show={showShare}>
        <div className="flex flex-col p6 items-center relative">
          <div className="absolute top-4 right-4 flex">
            <button
              className="icon-btn"
              onClick={() => {
                setShowShare(!showShare);
                setShareContent("");
              }}
            >
              <div className="i-carbon-close"></div>
            </button>
          </div>
          <p className="text-xl font-serif mb4">
            <b>分享</b>
          </p>
          <div className="grid-cols-2 gap-2 my4">
            <input
              className="bg-transparent p3 outline-none"
              placeholder="输入一个四字成语"
              value={shareContent}
              onChange={(e) => {
                setShareContent(e.target.value);
                setShareContentCopyed(false);
              }}
            />
            <button
              className="mt3 btn"
              style={{ padding: "0.5rem 1.5rem" }}
              disabled={!shareContent}
              onClick={handleShare}
            >
              {shareContentCopyed ? "Copied!" : "确 定"}
            </button>
          </div>
        </div>
      </Popover>
    </main>
  );
};

export default App;
