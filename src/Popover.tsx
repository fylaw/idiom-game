import React, { useEffect, useState } from "react";
import "./App.css";

interface PopoverProps {
  show?: boolean;
  children?: React.ReactNode; // children是React中特殊属性，用于接收任意类型的子元素
}

const Popover: React.FC<PopoverProps> = ({ show, children }) => {
  const [isShow, setIsShow] = useState<boolean>(false);

  useEffect(() => {
    setIsShow(show ?? false);
  }, [show]);

  return (
    <div
      className={
        "fixed z-40 bottom-0 left-0 right-0 top-0" +
        (isShow ? "" : " pointer-events-none")
      }
    >
      <div
        className={
          "bg-base left-0 right-0 top-0 bottom-0 absolute transition-opacity duration-500 ease-out " +
          (isShow ? "opacity-50" : "opacity-0")
        }
      ></div>
      <div
        className="bg-base border-base absolute transition-all duration-200 ease-out max-w-screen max-h-screen overflow-auto scrolls top-0 left-0 right-0 border-b"
        style={isShow ? {} : { transform: "translateY(-100%)" }}
      >
        {children}
      </div>
    </div>
  );
};

export { Popover };
