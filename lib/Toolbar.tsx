import React, { useState, useRef } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Image,
  Video,
  Type,
  Palette,
} from "lucide-react";
import { ToolbarProps, FormatType, HeadingType } from "./types";
import { executeCommand, isFormatActive } from "./utils";

export const Toolbar: React.FC<ToolbarProps> = ({
  editorRef,
  allowImages = true,
  allowVideos = true,
  onImageUpload,
  onVideoUpload,
}) => {
  const [textColor, setTextColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState("16");
  const [heading, setHeading] = useState<HeadingType>("p");
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleFormat = (format: FormatType) => {
    executeCommand(format);
    editorRef.current?.focus();
  };

  const handleHeadingChange = (newHeading: HeadingType) => {
    setHeading(newHeading);
    executeCommand("formatBlock", newHeading);
    editorRef.current?.focus();
  };

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
    executeCommand("fontSize", size);
    editorRef.current?.focus();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const img = document.createElement("img");
      img.src = url;
      img.style.maxWidth = "100%";
      img.style.height = "auto";

      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.insertNode(img);
      }
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.style.maxWidth = "100%";
      video.style.height = "auto";

      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.insertNode(video);
      }
      if (videoInputRef.current) videoInputRef.current.value = "";
    }
  };

  return (
    <div className="rte-toolbar">
      <div className="rte-toolbar-group">
        <select
          value={heading}
          onChange={(e) => handleHeadingChange(e.target.value as HeadingType)}
          className="rte-toolbar-select"
        >
          <option value="p">فقرة</option>
          <option value="h1">عنوان 1</option>
          <option value="h2">عنوان 2</option>
          <option value="h3">عنوان 3</option>
          <option value="h4">عنوان 4</option>
          <option value="h5">عنوان 5</option>
          <option value="h6">عنوان 6</option>
        </select>
        <div className="rte-toolbar-divider" />
        <Type size={16} />
        <select
          value={fontSize}
          onChange={(e) => handleFontSizeChange(e.target.value)}
          className="rte-toolbar-select rte-toolbar-select-small"
        >
          <option value="1">10px</option>
          <option value="2">13px</option>
          <option value="3">16px</option>
          <option value="4">18px</option>
          <option value="5">24px</option>
          <option value="6">32px</option>
          <option value="7">48px</option>
        </select>
      </div>

      <div className="rte-toolbar-group">
        <button
          onClick={() => handleFormat("bold")}
          className={`rte-toolbar-button ${isFormatActive("bold") ? "rte-toolbar-button-active" : ""}`}
          title="غامق"
        >
          <Bold size={18} />
        </button>
        <button
          onClick={() => handleFormat("italic")}
          className={`rte-toolbar-button ${isFormatActive("italic") ? "rte-toolbar-button-active" : ""}`}
          title="مائل"
        >
          <Italic size={18} />
        </button>
        <button
          onClick={() => handleFormat("underline")}
          className={`rte-toolbar-button ${isFormatActive("underline") ? "rte-toolbar-button-active" : ""}`}
          title="تحتية"
        >
          <Underline size={18} />
        </button>
        <button
          onClick={() => handleFormat("strikethrough")}
          className={`rte-toolbar-button ${isFormatActive("strikethrough") ? "rte-toolbar-button-active" : ""}`}
          title="شطب"
        >
          <Strikethrough size={18} />
        </button>
      </div>

      <div className="rte-toolbar-group">
        <input
          type="color"
          value={textColor}
          onChange={(e) => {
            setTextColor(e.target.value);
            executeCommand("foreColor", e.target.value);
          }}
          className="rte-color-input"
          title="لون النص"
        />
        <input
          type="color"
          value={bgColor}
          onChange={(e) => {
            setBgColor(e.target.value);
            executeCommand("backColor", e.target.value);
          }}
          className="rte-color-input"
          title="لون الخلفية"
        />
      </div>

      <div className="rte-toolbar-group">
        <button
          onClick={() => handleFormat("justifyLeft")}
          className={`rte-toolbar-button ${isFormatActive("justifyLeft") ? "rte-toolbar-button-active" : ""}`}
          title="يسار"
        >
          <AlignLeft size={18} />
        </button>
        <button
          onClick={() => handleFormat("justifyCenter")}
          className={`rte-toolbar-button ${isFormatActive("justifyCenter") ? "rte-toolbar-button-active" : ""}`}
          title="وسط"
        >
          <AlignCenter size={18} />
        </button>
        <button
          onClick={() => handleFormat("justifyRight")}
          className={`rte-toolbar-button ${isFormatActive("justifyRight") ? "rte-toolbar-button-active" : ""}`}
          title="يمين"
        >
          <AlignRight size={18} />
        </button>
        <button
          onClick={() => handleFormat("justifyFull")}
          className={`rte-toolbar-button ${isFormatActive("justifyFull") ? "rte-toolbar-button-active" : ""}`}
          title="توزيع"
        >
          <AlignJustify size={18} />
        </button>
      </div>

      <div className="rte-toolbar-group">
        <button
          onClick={() => handleFormat("insertUnorderedList")}
          className={`rte-toolbar-button ${isFormatActive("insertUnorderedList") ? "rte-toolbar-button-active" : ""}`}
          title="قائمة نقطية"
        >
          <List size={18} />
        </button>
        <button
          onClick={() => handleFormat("insertOrderedList")}
          className={`rte-toolbar-button ${isFormatActive("insertOrderedList") ? "rte-toolbar-button-active" : ""}`}
          title="قائمة أرقام"
        >
          <ListOrdered size={18} />
        </button>
      </div>

      {(allowImages || allowVideos) && (
        <div className="rte-toolbar-group">
          {allowImages && (
            <>
              <button
                onClick={() => imageInputRef.current?.click()}
                className="rte-toolbar-button"
                title="صورة"
              >
                <Image size={18} />
              </button>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: "none" }}
              />
            </>
          )}
          {allowVideos && (
            <>
              <button
                onClick={() => videoInputRef.current?.click()}
                className="rte-toolbar-button"
                title="فيديو"
              >
                <Video size={18} />
              </button>
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoUpload}
                style={{ display: "none" }}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};
