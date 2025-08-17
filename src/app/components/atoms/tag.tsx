
interface TagProps {
  tag: string;
  color: string;
  colorStrong: number;
}

export default function Tag(props: TagProps) {

  return (
    <p className={`rounded-full bg-${props.color}-${props.colorStrong} px-2 py-1 text-sm font-black`}>
      {props.tag}
    </p>
  )
}