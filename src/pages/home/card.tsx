import type { FC } from "react";
import ExternalCardWrapper from "../../components/external-card-wrapper";
import CardWrapper from "../../components/card-wrapper";
import { MdFavoriteBorder, MdOutlineCommentBank, MdSend } from "react-icons/md";
import type { Post } from "../../types";
import { getTimeText } from "../../utils";

const ACTIONS = {
  LIKE: "like",
  COMMENT: "comment",
  SHARE: "share",
};

export const Card: FC<Post> = ({ avatar, name, time, content, emoji }) => {
  const handleButtonClick = (action: string) => {
    console.log(action);
    alert("function not implemented");
  };

  return (
    <ExternalCardWrapper className="p-2">
      <CardWrapper className="p-3">
        <div className="flex items-center gap-2">
          <img src={avatar} alt="user-avatar" className="w-10 h-10" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{name}</span>
            <span className="text-sm text-gray-500">{getTimeText(time)}</span>
          </div>
        </div>
        <div className="flex items-start gap-2 mt-4">
          <div className="rounded-full bg-gray-100 flex items-center justify-center p-2 w-12 h-8">
            {emoji}
          </div>
          <span className="text-md font-medium break-all">{content}</span>
        </div>
      </CardWrapper>
      <div className="flex items-center gap-2 px-4 py-2">
        <button
          className="p-1 hover:text-black rounded-lg text-gray-500 cursor-pointer"
          onClick={() => handleButtonClick(ACTIONS.LIKE)}
        >
          <MdFavoriteBorder size={20} />
        </button>
        <button
          className="p-1 hover:text-black rounded-lg text-gray-500 cursor-pointer"
          onClick={() => handleButtonClick(ACTIONS.COMMENT)}
        >
          <MdOutlineCommentBank size={20} />
        </button>
        <button
          className="p-1 hover:text-black rounded-lg text-gray-500 cursor-pointer"
          onClick={() => handleButtonClick(ACTIONS.SHARE)}
        >
          <MdSend size={20} />
        </button>
      </div>
    </ExternalCardWrapper>
  );
};
