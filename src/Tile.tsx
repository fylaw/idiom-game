import React, { useEffect, useState } from "react";
import "./App.css";

type State = "none" | "mis" | "ok";
type Tune = 0 | 1 | 2 | 3 | 4;

type WordInfo = {
  word?: string;
  wordState?: State;

  initial?: string;
  initialState?: State;

  final?: string;
  finalHead?: string;
  finalBody?: string;
  finalTail?: string;
  finalState?: State;

  num?: Tune;
  numState?: State;
};

type TileProps = {
  wordInfo?: WordInfo;
  revealed?: boolean;
  delay?: number;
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

const fetchNumSymbol = (num: Tune, numState: State, tileState: boolean) => {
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
  if (tileState) className = "";

  const symbolStyle: React.CSSProperties = {
    bottom: "0.78rem",
    width: "86%",
    left: "8%",
    position: "absolute",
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
          fill="none"
        >
          <path
            d="M3.35 8C2.60442 8 2 8.60442 2 9.35V10.35C2 11.0956 2.60442 11.7 3.35 11.7H17.35C18.0956 11.7 18.7 11.0956 18.7 10.35V9.35C18.7 8.60442 18.0956 8 17.35 8H3.35Z"
            fill="currentColor"
          ></path>
        </svg>
      );
      break;
    case 2:
      e = (
        <svg
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={symbolStyle}
        >
          <path
            d="M16.581 3.71105C16.2453 3.27254 15.6176 3.18923 15.1791 3.52498L3.26924 12.6439C2.83073 12.9796 2.74743 13.6073 3.08318 14.0458L4.29903 15.6338C4.63478 16.0723 5.26244 16.1556 5.70095 15.8199L17.6108 6.70095C18.0493 6.3652 18.1327 5.73754 17.7969 5.29903L16.581 3.71105Z"
            fill="currentColor"
          ></path>
        </svg>
      );
      break;
    case 3:
      e = (
        <svg
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={symbolStyle}
        >
          <path
            d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
            fill="currentColor"
          ></path>
        </svg>
      );
      break;
    case 4:
      e = (
        <svg
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={symbolStyle}
        >
          <path
            d="M4.12282 3.71105C4.45857 3.27254 5.08623 3.18923 5.52474 3.52498L17.4346 12.6439C17.8731 12.9796 17.9564 13.6073 17.6207 14.0458L16.4048 15.6338C16.0691 16.0723 15.4414 16.1556 15.0029 15.8199L3.09303 6.70095C2.65452 6.3652 2.57122 5.73754 2.90697 5.29903L4.12282 3.71105Z"
            fill="currentColor"
          ></path>
        </svg>
      );
      break;
    default:
      break;
  }

  return e;
};

const Tile: React.FC<TileProps> = ({ wordInfo, revealed, delay = 0 }) => {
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
  className="h-20 w-20 border-2 flex flex-x-center relative leading-1em font-serif border-base front"
  style={{ transitionDelay: `${delay}ms`, transitionDuration: ".6s" }}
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
                  {word.finalHead && (
                    <div className="relative">
                      <div>{word.finalHead}</div>
                    </div>
                  )}
                  {word.finalBody && (
                    <div className="relative">
                      <div>{word.finalBody}</div>
                      {word.num && fetchNumSymbol(word.num, "none", false)}
                    </div>
                  )}
                  {word.finalTail && (
                    <div className="relative">
                      <div>{word.finalTail}</div>
                    </div>
                  )}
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
  style={{ transitionDelay: `${delay}ms`, animationDelay: `${delay}ms`, transitionDuration: ".6s" }}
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
                        fetchNumSymbol(
                          word.num,
                          word.numState || "none",
                          tileState
                        )}
                    </div>
                  )}

                  {word.finalTail && (
                    <div className="relative">
                      <div
                        className={fetchStateClass(tileState, word.finalState)}
                      >
                        {word.finalTail}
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

export { type WordInfo, type Tune, Tile };
