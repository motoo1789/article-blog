
interface TagProps {
  tag: string;
  color: string;
}

export default function Tag(props: TagProps) {
  return (
    <>
      <p className="rounded-full bg-amber-100 px-2 py-1 text-sm font-black">
        {props.tag}
      </p>
    </>
  )
}