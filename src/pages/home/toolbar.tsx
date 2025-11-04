import type { FC } from "react";
import ExternalCardWrapper from "../../components/external-card-wrapper";
import {
  MdFormatListBulleted,
  MdFormatListNumbered,
  MdFormatQuote,
  MdCode,
  MdDeleteOutline,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md";

const ACTIONS = {
  BOLD: "bold",
  ITALIC: "italic",
  UNDERLINE: "underline",
  LIST_BULLETED: "list_bulleted",
  LIST_NUMBERED: "list_numbered",
  QUOTE: "quote",
  CODE: "code",
  DELETE: "delete",
};

export const Toolbar: FC = () => {
  const handleButtonClick = (action?: string) => {
    console.log(action);
    alert("function not implemented");
  };

  return (
    <div className="flex items-center justify-between">
      <ExternalCardWrapper className="p-1 rounded-xl flex items-center">
        <button
          className="p-2 shadow-sm rounded-lg text-sm font-medium bg-white cursor-pointer flex items-center gap-1"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            handleButtonClick();
          }}
        >
          <span>Paragraph</span>
          <MdOutlineKeyboardArrowDown size={20} />
        </button>
        <div className="flex items-center gap-1 ml-6">
          <button
            className="hover:bg-gray-200 rounded-lg bg-white w-8 h-8 flex items-center justify-center cursor-pointer"
            onClick={() => handleButtonClick(ACTIONS.BOLD)}
          >
            <span>B</span>
          </button>
          <button
            className="hover:text-black text-gray-500 rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer"
            onClick={() => handleButtonClick(ACTIONS.ITALIC)}
          >
            <span className="italic ">I</span>
          </button>
          <button
            className="hover:text-black text-gray-500 rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer"
            onClick={() => handleButtonClick(ACTIONS.UNDERLINE)}
          >
            <span className="underline ">U</span>
          </button>
        </div>
        <div className="h-8 w-px bg-gray-300 mx-3" />
        <button
          className="hover:text-black rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer text-gray-500"
          onClick={() => handleButtonClick(ACTIONS.LIST_BULLETED)}
        >
          <MdFormatListBulleted size={20} />
        </button>
        <button
          className="hover:text-black rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer text-gray-500"
          onClick={() => handleButtonClick(ACTIONS.LIST_NUMBERED)}
        >
          <MdFormatListNumbered size={20} />
        </button>
        <div className="h-8 w-px bg-gray-300 mx-3" />
        <button
          className="hover:text-black rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer text-gray-500"
          onClick={() => handleButtonClick(ACTIONS.QUOTE)}
        >
          <MdFormatQuote size={20} />
        </button>
        <button
          className="hover:text-black rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer text-gray-500"
          onClick={() => handleButtonClick(ACTIONS.CODE)}
        >
          <MdCode size={20} />
        </button>
      </ExternalCardWrapper>

      <button
        className="p-2 bg-red-100 hover:bg-red-200 cursor-pointer rounded-lg"
        onClick={() => handleButtonClick(ACTIONS.DELETE)}
      >
        <MdDeleteOutline size={20} color="red" />
      </button>
    </div>
  );
};
