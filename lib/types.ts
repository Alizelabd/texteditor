import React from "react";

export type FormatType =
  | "bold"
  | "italic"
  | "underline"
  | "strikethrough"
  | "superscript"
  | "subscript"
  | "foreColor"
  | "backColor"
  | "fontSize"
  | "formatBlock"
  | "justifyLeft"
  | "justifyCenter"
  | "justifyRight"
  | "justifyFull"
  | "insertUnorderedList"
  | "insertOrderedList";

export type HeadingType = "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface RichTextEditorProps {
  value?: string;
  onChange?: (html: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
  maxHeight?: string;
  disabled?: boolean;
  readOnly?: boolean;
  onImageUpload?: (file: File) => Promise<string>;
  onVideoUpload?: (file: File) => Promise<string>;
  showToolbar?: boolean;
  toolbarPosition?: "top" | "bottom";
  allowImages?: boolean;
  allowVideos?: boolean;
  maxFileSize?: number;
}

export interface ToolbarProps {
  editorRef: React.RefObject<HTMLDivElement>;
  onImageUpload?: (file: File) => Promise<string>;
  onVideoUpload?: (file: File) => Promise<string>;
  allowImages?: boolean;
  allowVideos?: boolean;
  maxFileSize?: number;
}

export interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
}
