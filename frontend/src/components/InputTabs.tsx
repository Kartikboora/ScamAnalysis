import { useState } from "react";
import MessageInput from "./MessageInput";
import UrlInput from "./UrlInput";
import ImageInput from "./ImageInput";
import AudioInput from "./AudioInput";

type Tab = "text" | "url" | "image" | "audio";

interface Props {
  onResult: (data: any) => void;
  onError: () => void;
}

const InputTabs = ({ onResult, onError }: Props) => {
  const [tab, setTab] = useState<Tab>("text");

  const tabs: Tab[] = ["text", "url", "image", "audio"]; //

  return (
    <div className="max-w-xl mx-auto">
      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {["text", "url", "image", "audio"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t as Tab)}
            className={`px-4 py-2 rounded-md ${
              tab === t ? "bg-primary text-white" : "bg-muted"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>


      {tab === "text" && <MessageInput onResult={onResult} onError={onError} />}
      {tab === "url" && <UrlInput onResult={onResult} onError={onError} />}
      {tab === "image" && <ImageInput onResult={onResult} onError={onError} />}
      {tab === "audio" && <AudioInput onResult={onResult} onError={onError} />}
    </div>
  );
};

export default InputTabs;
