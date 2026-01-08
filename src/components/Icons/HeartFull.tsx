type IconProps = {
  width: number;
  height: number;
  color: string;
};

const HeartFull = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
    >
      <g>
        <path
          fill={color}
          d="M453.4 290.5 273.7 470.2c-9.8 9.8-25.6 9.8-35.4 0L58.6 290.5l-17.7-17.7C13.6 245.5 0 209.8 0 174.1s13.6-71.5 40.9-98.7c54.5-54.5 142.9-54.5 197.4 0 9.8 9.8 25.6 9.8 35.4 0 54.5-54.5 142.9-54.5 197.4 0 27.3 27.2 40.9 63 40.9 98.7s-13.6 71.5-40.9 98.7l-17.7 17.7-179.7 179.7c-9.8 9.8-25.6 9.8-35.4 0L58.6 290.5"
          opacity="1"
          data-original={color}
        />
      </g>
    </svg>
  );
};

export default HeartFull;
