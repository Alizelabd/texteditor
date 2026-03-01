import { FormatType } from "./types";

export const executeCommand = (
  command: FormatType | string,
  value?: string,
) => {
  document.execCommand(command, false, value);
};

export const isFormatActive = (format: FormatType): boolean => {
  return document.queryCommandState(format);
};

export const sanitizeHtml = (html: string): string => {
  const div = document.createElement("div");
  div.innerHTML = html;
  const scripts = div.querySelectorAll("script");
  scripts.forEach((script) => script.remove());
  return div.innerHTML;
};
