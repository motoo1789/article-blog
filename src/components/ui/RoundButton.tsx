"use client";

interface RoundButtonProps {
  label: string;
  margin?: string;
  onClick: () => void;
}

export default function RoundButton(props: RoundButtonProps) {
  return (
    <button 
      className={`bg-blue-500 text-white  rounded-xl py-2 px-4 ${props.margin || ""}`} 
      onClick={props.onClick}
    >
        {props.label}
    </button>
  );
}