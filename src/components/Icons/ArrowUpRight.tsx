type IconProps = {
  width: number;
  height: number;
  color: string;
};

const ArrowUpRight = ({ width, height, color }: IconProps) => {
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
          d="M4382 1866h22196v22196h-2490V6124L3995 26217l-1768-1767L22321 4356H4382z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default ArrowUpRight;
