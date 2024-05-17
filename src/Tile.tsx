import React, { useEffect, useState } from "react";
import "./App.css";

type State = "none" | "mis" | "ok";
type Tune = 0 | 1 | 2 | 3 | 4;

type WordInfo = {
  word?: string;
  wordState?: State;

  initial?: string;
  initialState?: State;

  finalHead?: string;
  finalBody?: string;
  finalEnd?: string;
  finalState?: State;

  num?: Tune;
  numState?: State;
};

type TileProps = {
  wordInfo?: WordInfo;
  revealed?: boolean;
};

const fetchStateClass = (tileState: boolean, numState?: State) => {
  if (tileState || !numState) return "";

  switch (numState) {
    case "ok":
      return "text-ok";
    case "mis":
      return "text-mis";
    default:
      return "op35";
  }
};

const fetchWordStateClass = (tileState: boolean, wordState?: State) => {
  if (tileState) return "";

  switch (wordState) {
    case "ok":
      return "";
    case "mis":
      return "text-mis";
    default:
      return "op80";
  }
};

const fetchNumSymbol = (num: Tune, numState: State) => {
  let className = "op35";
  switch (numState) {
    case "ok":
      className = "text-ok";
      break;
    case "mis":
      className = "text-mis";
      break;
    default:
      break;
  }

  const symbolStyle: React.CSSProperties = {
    bottom: "0.78rem",
    width: "86%",
    left: "8%",
    position: "absolute",
    fill: "none",
  };

  let e = <></>;
  switch (num) {
    case 1:
      e = (
        <svg
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={symbolStyle}
        >
          <path
            d="M3.35 8C2.60442 8 2 8.60442 2 9.35V10.35C2 11.0956 2.60442 11.7 3.35 11.7H17.35C18.0956 11.7 18.7 11.0956 18.7 10.35V9.35C18.7 8.60442 18.0956 8 17.35 8H3.35Z"
            fill="currentColor"
          ></path>
        </svg>
      );
      break;
    case 2:
      break;
    case 3:
      break;
    case 4:
      break;
    default:
      break;
  }

  return e;
};

const Tile: React.FC<TileProps> = ({ wordInfo, revealed }) => {
  const [word, setWord] = useState<WordInfo>();
  const [iRevealed, setIRevealed] = useState<boolean>(false);
  const [tileState, setTileState] = useState<boolean>(false);

  useEffect(() => {
    setWord(wordInfo);
    setTileState(
      wordInfo?.wordState === "ok" &&
        wordInfo.initialState === "ok" &&
        wordInfo?.finalState === "ok" &&
        wordInfo?.numState === "ok"
    );
  }, [wordInfo]);

  useEffect(() => {
    setIRevealed(revealed === true);
  }, [revealed]);

  return (
    <div className={"w-20 h-20 m1 tile " + (iRevealed ? "revealed" : "")}>
      <div
        className="h-20 w-20 border-2 flex flex-x-center relativ eading-1em font-serif border-base front"
        style={{ transitionDelay: "0ms" }}
      >
        {word?.word && (
          <>
            <div
              className={
                "absolute text-3xl leading-1em top-8" +
                (word.wordState === "mis" ? " text-mis " : "")
              }
            >
              {word.word}
            </div>
            <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
              <div className="relative  ma items-start flex flex-x-center">
                <div className={"mx-1px"}>{word.initial}</div>
                <div className="mx-1px flex">
                  <div className="relative">
                    <div>
                      {word.finalHead}
                      {word.finalBody}
                      {word.finalEnd}
                    </div>
                    {word.num &&
                      word.numState &&
                      fetchNumSymbol(word.num, word.numState)}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div
        className={
          "h-20 w-20 border-2 flex flex-x-center relative leading-1em font-serif " +
          (iRevealed ? "border-transparent" : "border-base") +
          (tileState ? " bg-ok text-white " : " bg-gray-400/8 ") +
          " back "
        }
        style={{ transitionDelay: "0ms", animationDelay: "0ms" }}
      >
        {word?.word && (
          <>
            <div
              className={
                "absolute text-3xl leading-1em top-8 " +
                fetchWordStateClass(tileState, word.wordState)
              }
            >
              {word.word}
            </div>
            <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
              <div className="relative  ma items-start flex flex-x-center">
                <div
                  className={
                    "mx-1px " + fetchStateClass(tileState, word.initialState)
                  }
                >
                  {word.initial}
                </div>
                <div className="mx-1px flex">
                  {word.finalHead && (
                    <div className="relative">
                      <div
                        className={fetchStateClass(tileState, word.finalState)}
                      >
                        {word.finalHead}
                      </div>
                    </div>
                  )}

                  {word.finalBody && (
                    <div className="relative">
                      <div
                        className={fetchStateClass(tileState, word.finalState)}
                      >
                        {word.finalBody}
                      </div>
                      {word.num &&
                        word.numState &&
                        fetchNumSymbol(word.num, word.numState)}
                    </div>
                  )}

                  {word.finalEnd && (
                    <div className="relative">
                      <div
                        className={fetchStateClass(tileState, word.finalState)}
                      >
                        {word.finalEnd}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export { Tile };
