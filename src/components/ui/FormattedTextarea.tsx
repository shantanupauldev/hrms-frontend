import { useRef } from "react";
import { Bold, Heading2, List } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  autoFocus?: boolean;
}

// Matches the lightweight **bold** / "* bullet" syntax already understood by
// DailyUpdatesList's renderUpdateText — a toolbar over plain textarea markup,
// not a full WYSIWYG editor, so authored text always renders correctly.
const FormattedTextarea = ({ value, onChange, rows = 5, placeholder, autoFocus }: Props) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const toggleBold = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end);
    const isBolded = selected.startsWith("**") && selected.endsWith("**") && selected.length >= 4;

    const newValue = isBolded
      ? value.slice(0, start) + selected.slice(2, -2) + value.slice(end)
      : value.slice(0, start) + `**${selected}**` + value.slice(end);
    onChange(newValue);

    const cursorStart = isBolded ? start : start + 2;
    const cursorEnd = isBolded ? end - 4 : end + 2;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const toggleHeading = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const nextBreak = value.indexOf("\n", end);
    const lineEnd = nextBreak === -1 ? value.length : nextBreak;

    const block = value.slice(lineStart, lineEnd);
    const lines = block.split("\n");
    const alreadyHeading = lines.every(
      (l) => l.trim() === "" || /^#{1,6}\s/.test(l.trim()),
    );

    const newLines = lines.map((l) =>
      l.trim() === ""
        ? l
        : alreadyHeading
          ? l.replace(/^(\s*)#{1,6}\s/, "$1")
          : `### ${l}`,
    );
    const newBlock = newLines.join("\n");
    const newValue = value.slice(0, lineStart) + newBlock + value.slice(lineEnd);
    onChange(newValue);

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(lineStart, lineStart + newBlock.length);
    });
  };

  const toggleBulletList = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const nextBreak = value.indexOf("\n", end);
    const lineEnd = nextBreak === -1 ? value.length : nextBreak;

    const block = value.slice(lineStart, lineEnd);
    const lines = block.split("\n");
    const alreadyBulleted = lines.every(
      (l) => l.trim() === "" || /^\*\s/.test(l.trim()),
    );

    const newLines = lines.map((l) =>
      l.trim() === ""
        ? l
        : alreadyBulleted
          ? l.replace(/^(\s*)\*\s/, "$1")
          : `* ${l}`,
    );
    const newBlock = newLines.join("\n");
    const newValue = value.slice(0, lineStart) + newBlock + value.slice(lineEnd);
    onChange(newValue);

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(lineStart, lineStart + newBlock.length);
    });
  };

  return (
    <div className="border border-slate-300 rounded-lg bg-white overflow-hidden transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
      <div className="flex items-center gap-1 px-2 py-1.5 border-b border-slate-200 bg-slate-50">
        <button
          type="button"
          onClick={toggleBold}
          title="Bold"
          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition cursor-pointer"
        >
          <Bold size={14} />
        </button>
        <button
          type="button"
          onClick={toggleHeading}
          title="Heading"
          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition cursor-pointer"
        >
          <Heading2 size={14} />
        </button>
        <button
          type="button"
          onClick={toggleBulletList}
          title="Bullet list"
          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 transition cursor-pointer"
        >
          <List size={14} />
        </button>
      </div>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full border-0 px-3 py-2 text-sm text-slate-700 bg-white placeholder:text-slate-400 outline-none resize-none"
      />
    </div>
  );
};

export default FormattedTextarea;
