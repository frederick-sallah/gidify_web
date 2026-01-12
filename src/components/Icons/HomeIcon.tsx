type IconProps = {
  width: number;
  height: number;
  color: string;
};

const HomeIcon = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <g>
        <path
          d="M19 21h-4a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.78a1 1 0 0 1 2 0V19h2v-2a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v2h2v-8.78a1 1 0 1 1 2 0V20a1 1 0 0 1-1 1z"
          fill={color}
          opacity="1"
          data-original="#000000"
        ></path>
        <path
          d="M21 13a1 1 0 0 1-.665-.253L12 5.338l-8.335 7.409a1 1 0 1 1-1.33-1.494l9-8a1 1 0 0 1 1.33 0l9 8A1 1 0 0 1 21 13z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default HomeIcon;
