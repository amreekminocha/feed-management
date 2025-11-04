import { useState, type FC } from "react";
import CardWrapper from "../../components/card-wrapper";
import ExternalCardWrapper from "../../components/external-card-wrapper";
import { MdOutlineAdd, MdMic, MdOutlineVideocam, MdSend } from "react-icons/md";
import { Toolbar } from "./toolbar";
import type { Post } from "../../types";
import { useGlobalState } from "../../hooks/global-state";
import { TOAST_TYPES } from "../../constants";

const MORE_ACTIONS = {
  ADD: "add",
  MIC: "mic",
  VIDEOCAM: "videocam",
};

interface InputBoxProps {
  onAddPost: (post: Omit<Post, "time" | "avatar" | "name" | "id">) => void;
}

export const InputBox: FC<InputBoxProps> = ({ onAddPost }) => {
  const [text, setText] = useState("");
  const { showToast } = useGlobalState();

  const handleButtonClick = (action: string) => {
    console.log(action);
    alert("function not implemented");
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleAddPost = () => {
    if (!text.trim()) return alert("Cannot add empty post");

    onAddPost({
      content: text,
      emoji: "🥴",
    });
    setText("");
    showToast("Post added successfully!", TOAST_TYPES.SUCCESS);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleAddPost();
    }
  };

  return (
    <ExternalCardWrapper className="p-2">
      <CardWrapper>
        <div className="p-2">
          <Toolbar />
        </div>

        <div className="my-4 ml-3 flex items-start gap-3">
          <span className="text-xl">☺</span>
          <textarea
            placeholder="How are you feeling today?"
            className="flex-1 h-[100px] text-lg resize-none outline-none placeholder:text-gray-400"
            value={text}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="flex items-center justify-between px-3 py-2 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <button
              className="p-2 bg-gray-100 rounded-lg text-gray-500 cursor-pointer"
              onClick={() => handleButtonClick(MORE_ACTIONS.ADD)}
            >
              <MdOutlineAdd size={20} />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 cursor-pointer"
              onClick={() => handleButtonClick(MORE_ACTIONS.MIC)}
            >
              <MdMic size={20} />
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 cursor-pointer"
              onClick={() => handleButtonClick(MORE_ACTIONS.VIDEOCAM)}
            >
              <MdOutlineVideocam size={20} />
            </button>
          </div>

          <button
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 cursor-pointer"
            onClick={handleAddPost}
          >
            <MdSend size={24} color="blue" />
          </button>
        </div>
      </CardWrapper>
    </ExternalCardWrapper>
  );
};
