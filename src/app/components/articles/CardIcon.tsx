
interface CardIconProps {
  iconUrl: string;
}

export default function CardIcon(props: CardIconProps) {
  return (
    <>
     <div className="flex h-45 items-center justify-center bg-neutral-50">
        <div className="flex h-30 w-30 items-center justify-center rounded-full bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            {/* Icon from Simple Icons by Simple Icons Collaborators - https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md */}
            <path
              fill="currentColor"
              d={props.iconUrl}
            />
          </svg>
        </div>
      </div>
    </>
  );
}
