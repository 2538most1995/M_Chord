import { useRef, useEffect, type ReactNode } from "react";
import {
  XIcon,
  HeartIcon,
  ArrowUpRightIcon,
  MicrophoneStageIcon,
  ConfettiIcon,
  FeatherIcon,
  LightningIcon,
  DiscoBallIcon,
} from "@phosphor-icons/react";
import { categories } from "./library";
export const categoryIcons = [
  ConfettiIcon,
  FeatherIcon,
  LightningIcon,
  DiscoBallIcon,
];
export function Cover({ index }: { index: number }) {
  return (
    <span
      className="cover"
      aria-hidden
      style={{
        backgroundPosition:
          (index % 5) * 25 + "% " + Math.floor(index / 5) * 25 + "%",
      }}
    />
  );
}
export function Singer({ name }: { name: string }) {
  return name ? (
    <span
      className={"singer color" + ["ยิม", "ดรีม", "เดือน", "นิติ"].indexOf(name)}
    >
      <MicrophoneStageIcon size={15} weight="bold" />
      {name}
    </span>
  ) : (
    <span className="muted">–</span>
  );
}
export function Groups({ groups }: { groups: number[] }) {
  return (
    <span className="groups">
      {groups.map((n) => {
        const Icon = categoryIcons[n];
        return (
          <span key={n}>
            <Icon size={17} />
            {categories[n]}
          </span>
        );
      })}
      {!groups.length && "ทั่วไป"}
    </span>
  );
}
export function Favorite({
  yes,
  toggle,
}: {
  yes: boolean;
  toggle: () => void;
}) {
  return (
    <button
      className={"icon heart " + (yes ? "liked" : "")}
      aria-label={yes ? "ลบจากเพลงโปรด" : "เพิ่มในเพลงโปรด"}
      aria-pressed={yes}
      onClick={toggle}
    >
      <HeartIcon size={22} weight={yes ? "fill" : "regular"} />
    </button>
  );
}
export function Modal({
  title,
  close,
  children,
  small = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  small?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={small ? "small" : ""}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal">
        <header>
          <h2>{title}</h2>
          <button aria-label="ปิด" className="icon" onClick={close}>
            <XIcon />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export function Sources({ query }: { query: string }) {
  const search = (host: string) =>
    "https://www.google.com/search?q=" +
    encodeURIComponent("site:" + host + " คอร์ด " + query.trim());
  return (
    <div className="sources">
      {[
        ["DoChord", "dochord.com", "https://www.dochord.com/category/สากล/"],
        ["Chordtabs", "chordtabs.in.th", "https://chordtabs.in.th/"],
      ].map(([name, host, home]) => (
        <a
          className="btn"
          key={name}
          href={query.trim() ? search(host) : home}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name}
          <ArrowUpRightIcon />
        </a>
      ))}
    </div>
  );
}
