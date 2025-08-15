"use client";


interface RoundButtonProps {
  label: string;
  margin?: string;
  color?: string;
  colorStrong?: number;
  onClick: () => void;
}

export default function RoundButton(props: RoundButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // デフォルト動作を防ぐ
    e.stopPropagation(); // イベントの伝播を停止
    props.onClick();
  };

  return (
    <button 
      className={`bg-${props.color}-${props.colorStrong} text-white rounded-xl py-2 px-4 w-32 ${props.margin || ""}`} 
      onClick={handleClick}
    >
      {props.label}
    </button>
  );
}