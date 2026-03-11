type IconProps = {
  width: number;
  height: number;
  color: string;
};

const ArrowUpLeft = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 28444 28444"
    >
      <g>
        <path
          fillRule="nonzero"
          d="M24062 4356H6124l20093 20094-1767 1767L4356 6124v17938H1866V1866h22196z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default ArrowUpLeft;
