import React, { useRef, useEffect, useState } from "react";
import { RichTextEditorProps } from "./types";
import { Toolbar } from "./Toolbar";
import { sanitizeHtml } from "./utils";

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value = "",
  onChange,
  placeholder = "ابدأ الكتابة...",
  className = "",
  minHeight = "200px",
  maxHeight = "600px",
  disabled = false,
  readOnly = false,
  showToolbar = true,
  toolbarPosition = "top",
  allowImages = true,
  allowVideos = true,
  onImageUpload,
  onVideoUpload,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (editorRef.current && value) {
      editorRef.current.innerHTML = sanitizeHtml(value);
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current && onChange) {
      onChange(sanitizeHtml(editorRef.current.innerHTML));
    }
  };

  const toolbar = (
    <Toolbar
      editorRef={editorRef}
      allowImages={allowImages}
      allowVideos={allowVideos}
      onImageUpload={onImageUpload}
      onVideoUpload={onVideoUpload}
    />
  );

  return (
    <div
      className={`rte-container ${className} ${isFocused ? "rte-container-focused" : ""}`}
    >
      {showToolbar && toolbarPosition === "top" && toolbar}
      <div
        ref={editorRef}
        contentEditable={!disabled && !readOnly}
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="rte-editor"
        style={{ minHeight, maxHeight, overflowY: "auto" }}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />
      {showToolbar && toolbarPosition === "bottom" && toolbar}
    </div>
  );
};
