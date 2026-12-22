import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  /** Tailwind rang klassi, masalan: "bg-emerald-500" */
  dotClass?: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  icon?: LucideIcon;
  size?: "sm" | "md";
  id?: string;
  name?: string;
  className?: string;
  disabled?: boolean;
}

interface PanelPosition {
  /** placement "bottom" bo'lsa top, "top" bo'lsa bottom qiymati */
  top: number;
  left: number;
  width: number;
  placement: "bottom" | "top";
}

const PANEL_MAX_HEIGHT = 288;
const PANEL_GAP = 6;

export const Select = ({
  value,
  onChange,
  options,
  placeholder = "Tanlang",
  icon: Icon,
  size = "md",
  id,
  name,
  className = "",
  disabled = false,
}: SelectProps) => {
  const generatedId = useId();
  const triggerId = id ?? `select-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [position, setPosition] = useState<PanelPosition | null>(null);

  const selected = options.find((o) => o.value === value);

  const updatePosition = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement =
      spaceBelow < PANEL_MAX_HEIGHT + PANEL_GAP && rect.top > spaceBelow
        ? "top"
        : "bottom";

    setPosition({
      top:
        placement === "bottom"
          ? rect.bottom + PANEL_GAP
          : window.innerHeight - rect.top + PANEL_GAP,
      left: rect.left,
      width: Math.max(rect.width, 200),
      placement,
    });
  };

  const openMenu = () => {
    if (disabled) return;
    const index = options.findIndex((o) => o.value === value);
    setActiveIndex(index >= 0 ? index : 0);
    updatePosition();
    setOpen(true);
  };

  const closeMenu = (focusTrigger = false) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  };

  const selectOption = (option: SelectOption) => {
    onChange(option.value);
    closeMenu(true);
  };

  // Scroll / resize bo'lganda panel joyini yangilash
  useLayoutEffect(() => {
    if (!open) return;
    const handler = () => updatePosition();
    window.addEventListener("resize", handler);
    window.addEventListener("scroll", handler, true);
    return () => {
      window.removeEventListener("resize", handler);
      window.removeEventListener("scroll", handler, true);
    };
  }, [open]);

  // Tashqariga bosilganda yopish
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Faol elementni ko'rinadigan joyga scroll qilish
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    const el = panelRef.current?.children[activeIndex] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % options.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + options.length) % options.length);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (options[activeIndex]) selectOption(options[activeIndex]);
        break;
      case "Escape":
        e.preventDefault();
        closeMenu(true);
        break;
      case "Tab":
        closeMenu();
        break;
    }
  };

  const sizeClass =
    size === "sm"
      ? "py-2 pl-3 pr-2.5 text-xs font-medium"
      : "py-2.5 pl-3.5 pr-3 text-sm";

  return (
    <>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleKeyDown}
        className={`group flex w-full items-center gap-2 rounded-xl border bg-white text-left shadow-xs transition duration-150 focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${sizeClass} ${
          open
            ? "border-indigo-500 ring-4 ring-indigo-500/10"
            : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/60 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/10"
        } ${className}`}
      >
        {Icon && (
          <Icon
            className={`h-4 w-4 shrink-0 transition-colors ${
              open || selected ? "text-indigo-500" : "text-slate-400"
            }`}
          />
        )}
        {selected?.dotClass && (
          <span className={`h-2 w-2 shrink-0 rounded-full ${selected.dotClass}`} />
        )}
        <span
          className={`flex-1 truncate ${
            selected ? "text-slate-900" : "text-slate-400"
          }`}
        >
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:text-slate-600 ${
            open ? "rotate-180 text-indigo-500" : ""
          }`}
        />
      </button>

      {name && <input type="hidden" name={name} value={value} />}

      {open &&
        position &&
        createPortal(
          <ul
            ref={panelRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={triggerId}
            style={{
              ...(position.placement === "bottom"
                ? { top: position.top }
                : { bottom: position.top }),
              left: position.left,
              minWidth: position.width,
              maxHeight: PANEL_MAX_HEIGHT,
            }}
            className={`fixed z-[100] overflow-y-auto rounded-xl border border-slate-200/80 bg-white/95 p-1.5 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 backdrop-blur-md animate-[select-in_140ms_ease-out] ${
              position.placement === "top" ? "origin-bottom" : "origin-top"
            }`}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;
              return (
                <li
                  key={option.value || "__empty"}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectOption(option)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                    isActive ? "bg-slate-100/80" : ""
                  } ${isSelected ? "text-indigo-700" : "text-slate-700"}`}
                >
                  {option.dotClass && (
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${option.dotClass}`}
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate ${
                        isSelected ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="block truncate text-xs font-normal text-slate-500">
                        {option.description}
                      </span>
                    )}
                  </span>
                  <Check
                    className={`h-4 w-4 shrink-0 text-indigo-600 transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </>
  );
};

export default Select;
