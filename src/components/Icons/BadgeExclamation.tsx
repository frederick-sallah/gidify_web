type IconProps = {
  width: number;
  height: number;
  color: string;
};

const BadgeExclamation = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <g>
        <path
          fill={color}
          fillRule="evenodd"
          d="M19.77 16.76c-.21-1.02.23-2.06 1.09-2.63 1.52-1.01 1.52-3.25 0-4.26-.86-.57-1.3-1.61-1.09-2.63.36-1.79-1.22-3.37-3.01-3.01-1.02.21-2.06-.23-2.64-1.09a2.55 2.55 0 0 0-4.25 0C9.3 4 8.26 4.44 7.24 4.23c-1.79-.36-3.37 1.22-3.01 3.01C4.44 8.26 4 9.3 3.14 9.88a2.55 2.55 0 0 0 0 4.25c.86.57 1.29 1.61 1.09 2.63-.36 1.79 1.22 3.37 3.01 3.01 1.02-.21 2.06.23 2.64 1.09a2.55 2.55 0 0 0 4.25 0c.57-.86 1.61-1.29 2.63-1.09 1.79.36 3.37-1.22 3.01-3.01zM12 7.4a.6.6 0 0 1 .6.6v5a.6.6 0 1 1-1.2 0V8a.6.6 0 0 1 .6-.6zm0 7.99a.6.6 0 0 1 .6.6v.02a.6.6 0 0 1-1.2 0v-.02a.6.6 0 0 1 .6-.6z"
          clipRule="evenodd"
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default BadgeExclamation;
