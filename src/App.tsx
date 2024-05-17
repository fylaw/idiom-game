import React from "react";
import logo from "./logo.svg";
import "./App.css";

import { pinyin } from "pinyin-pro";
import { Tile } from "./Tile";

import { encrypt, decrypt } from "./Utils";

// 注意,最后一个v是轻声,比如苜蓿的发音
const yuanyin = "āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜü";
const _yuanyin = "aaaaooooeeeeiiiiuuuuuuuuu";

function App() {
  let qIndex = window.location.href.indexOf("q=");
  let q = window.location.href.substring(qIndex + 2);
  console.log(q);

  let idiom = decrypt(q);
  console.log(idiom);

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
        >
          {/* <svg
            className="ma"
            style={{ height: "2rem" }}
            viewBox="0 0 30 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.42799 2.21999C2.97999 2.57999 3.66399 3.23999 3.87999 3.81599C4.75599 4.29599 5.23599 2.50799 2.53599 2.09999L2.42799 2.21999ZM1.51599 4.87199C2.06799 5.21999 2.70399 5.84399 2.90799 6.38399C3.77199 6.86399 4.23999 5.09999 1.63599 4.76399L1.51599 4.87199ZM5.03199 4.06799C2.82399 8.89199 2.82399 8.89199 2.59599 9.31199C2.46399 9.55199 2.42799 9.56399 2.28399 9.56399H1.75599V9.82799C2.00799 9.85199 2.17599 9.87599 2.34399 9.99599C2.60799 10.176 2.67999 11.112 2.51199 12.336C2.54799 12.72 2.69199 12.936 2.90799 12.936C3.31599 12.936 3.55599 12.624 3.56799 12.108C3.61599 11.124 3.26799 10.584 3.26799 10.044C3.26799 9.75599 3.35199 9.37199 3.44799 8.99999C3.63999 8.42399 4.70799 5.61599 5.24799 4.12799L5.03199 4.06799ZM10.852 3.52799C10.468 5.49599 9.75999 7.34399 8.69199 8.93999C7.59999 7.45199 6.84399 5.63999 6.47199 3.52799H10.852ZM11.308 2.67599L10.792 3.17999H5.10399L5.21199 3.52799H6.19599C6.53199 5.91599 7.21599 7.91999 8.24799 9.52799C7.22799 10.848 5.90799 11.964 4.23999 12.792L4.37199 12.96C6.18399 12.24 7.56399 11.256 8.63199 10.08C9.48399 11.256 10.552 12.18 11.812 12.876C12.004 12.528 12.34 12.324 12.7 12.336L12.76 12.24C11.344 11.604 10.108 10.68 9.12399 9.49199C10.456 7.81199 11.212 5.80799 11.692 3.68399C11.968 3.65999 12.1 3.62399 12.196 3.51599L11.308 2.67599Z"
              fill="currentColor"
            ></path>
            <path
              d="M26.0297 3.69599V7.48799H24.2537L24.3617 7.84799H26.0297V8.56799H26.1497C26.3897 8.56799 26.7617 8.38799 26.7737 8.31599V3.80399C26.9777 3.76799 27.1577 3.67199 27.2177 3.58799L26.3297 2.87999L25.9217 3.33599H24.2777L24.3857 3.69599H26.0297ZM23.1737 3.69599V5.31599H20.9177V3.69599H23.1737ZM20.9177 7.34399V5.66399H23.1737V7.34399H20.9177ZM20.9177 7.69199H23.1737V8.14799H23.2937C23.5337 8.14799 23.8937 7.96799 23.9057 7.88399V3.76799C24.0857 3.73199 24.2417 3.64799 24.3137 3.57599L23.4737 2.91599L23.0777 3.33599H21.7697C21.9857 3.03599 22.2377 2.68799 22.4057 2.39999C22.6457 2.39999 22.7897 2.30399 22.8257 2.13599L21.6617 1.90799C21.6017 2.31599 21.4817 2.91599 21.4097 3.33599H20.9777L20.1977 2.97599V8.25599H20.3177C20.6177 8.25599 20.9177 8.08799 20.9177 8.01599V7.69199ZM19.7777 6.79199C19.2017 7.06799 18.6257 7.34399 18.1457 7.57199V3.86399C18.7217 3.68399 19.3217 3.41999 19.6457 3.25199C19.7897 3.31199 19.9097 3.31199 19.9577 3.23999L19.2617 2.55599C19.0697 2.75999 18.6977 3.08399 18.3257 3.39599L17.4137 3.11999V7.51199C17.4137 7.71599 17.3537 7.78799 17.0057 7.95599L17.4737 8.90399C17.5697 8.85599 17.6897 8.73599 17.7737 8.56799C18.6257 7.93199 19.4417 7.25999 19.8737 6.93599L19.7777 6.79199ZM16.7417 12.936C19.7177 12.144 20.5697 10.62 20.8577 8.96399C21.1097 8.96399 21.2657 8.87999 21.3137 8.69999L20.0537 8.44799C19.9457 10.224 19.2377 11.844 16.6577 12.768L16.7417 12.936ZM27.2297 10.32H27.0737C26.9417 10.98 26.8217 11.592 26.7137 11.772C26.6657 11.892 26.6177 11.916 26.4977 11.928C26.3297 11.952 25.8857 11.952 25.3337 11.952H24.0977C23.6417 11.952 23.5937 11.904 23.5937 11.724V8.86799C23.8097 8.81999 23.9297 8.72399 23.9537 8.56799L22.8257 8.44799V11.88C22.8257 12.48 23.0177 12.66 23.9777 12.66H25.3097C27.2177 12.66 27.6137 12.528 27.6137 12.168C27.6137 12.012 27.5417 11.916 27.2657 11.832L27.2297 10.32Z"
              fill="currentColor"
            ></path>
          </svg> */}
        </div>

        <div className="flex items-center justify-between md:max-w-md ma py4 px2">
          <div className="flex items-center">
            <button className="icon-btn mx2">
              <div className="i-carbon-help"></div>
            </button>
          </div>

          <div className="flex items-center=">
            <button className="icon-btn= mx2">
              <div className="i-carbon-settings"></div>
            </button>
            <button className="icon-btn= mx2">
              <div className="i-carbon-sun dark:i-carbon-moon"></div>
            </button>
          </div>
        </div>
      </nav>

      <div className="p4">
        <div>
          <div className="flex flex-col pt4 items-center">
            <div className="flex ">
              <div className="w-20 h-20 m1 tile">
                <div
                  className="h-20 w-20 border-2 flex flex-x-center relative leading-1em font-serif border-base front"
                  style={{ transitionDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative  ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="h-20 w-20 border-2 flex flex-x-center relative leading-1em font-serif border-base back"
                  style={{ transitionDelay: "0ms", animationDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-20 h-20 m1 tile">
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base front"
                  style={{ transitionDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative  ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base back"
                  style={{ transitionDelay: "0ms", animationDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex=">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-20 h-20 m1 tile">
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base front"
                  style={{ transitionDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative  ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base back"
                  style={{ transitionDelay: "0ms", animationDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex=">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-20 h-20 m1 tile">
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base front"
                  style={{ transitionDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative  ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="h-20 w-20 border-2 flex  flex-x-center relative leading-1em font-serif border-base back"
                  style={{ transitionDelay: "0ms", animationDelay: "0ms" }}
                >
                  <div className="absolute text-3xl leading-1em top-8">母</div>
                  <div className="absolute font-mono text-center left-0 right-0 font-100 flex flex-col items-center top-11px">
                    <div className="relative ma items-start flex flex-x-center">
                      <div className="mx-1px">m</div>
                      <div className="mx-1px flex=">
                        <div className="relative">
                          <div>u</div>
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="absolute"
                            style={{
                              bottom: "0.78rem",
                              width: "86%",
                              left: "8%",
                            }}
                          >
                            <path
                              d="M1.70711 7.70712C1.31658 7.3166 1.31658 6.68343 1.70711 6.29291L2.41421 5.5858C2.80474 5.19528 3.4379 5.19528 3.82843 5.5858L9.31502 11.0724C9.70555 11.4629 10.3387 11.4629 10.7292 11.0724L16.2158 5.5858C16.6064 5.19528 17.2395 5.19528 17.63 5.5858L18.3372 6.29291C18.7277 6.68343 18.7277 7.3166 18.3372 7.70712L10.7292 15.315C10.3387 15.7056 9.70555 15.7056 9.31502 15.315L1.70711 7.70712Z"
                              fill="currentColor"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex">
              <Tile
                revealed
                wordInfo={{
                  word: "母",
                  wordState: "ok",
                  initial: "m",
                  initialState: "ok",
                  finalHead: "",
                  finalBody: "u",
                  finalEnd: "",
                  finalState: "ok",
                  num: 3,
                  numState: "ok",
                }}
              />
              <Tile
                revealed
                wordInfo={{
                  word: "会",
                  initial: "h",
                  initialState: "none",
                  finalHead: "u",
                  finalBody: "i",
                  finalEnd: "",
                  finalState: "ok",
                  num: 4,
                  numState: "none",
                }}
              />
              <Tile
                revealed
                wordInfo={{
                  word: "深",
                  initial: "sh",
                  initialState: "mis",
                  finalHead: "",
                  finalBody: "e",
                  finalEnd: "n",
                  finalState: "none",
                  num: 1,
                  numState: "mis",
                }}
              />
              <Tile
                revealed
                wordInfo={{
                  word: "流",
                  wordState: "mis",
                  initial: "l",
                  initialState: "mis",
                  finalHead: "i",
                  finalBody: "u",
                  finalEnd: "",
                  finalState: "mis",
                  num: 2,
                  numState: "mis",
                }}
              />
            </div>

            <div className="flex">
              <Tile />
              <Tile />
              <Tile />
              <Tile />
            </div>

            <div style={{ marginTop: ".25rem" }}></div>

            <div className="flex flex-col gap-2 items-center">
              <div className="relative  border-2 border-base rounded-0">
                <input
                  className="bg-transparent= w-86 p3 outline-none text-center="
                  type="text"
                  autoComplete="false"
                  placeholder="输入四字词语..."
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
                disabled
              >
                确 定
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
