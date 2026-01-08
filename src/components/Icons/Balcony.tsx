type IconProps = {
  width: number;
  height: number;
  color: string;
};

const Balcony = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      x="0"
      y="0"
      viewBox="0 0 682.667 682.667"
    >
      <g>
        <path
          d="M206.29 591.23h381.03v20H206.29zM637.8 591.23h30.24v20H637.8zM723.18 591.23h94.53v20h-94.53zM315.99 651.23h20v188h-20zM439.61 651.23h20v188h-20zM563.23 651.23h20v188h-20zM686.84 651.23h20v188h-20zM743.18 528.24h-20V94.97c0-.41-.32-.73-.73-.73H299.91c-.41 0-.73.32-.73.73v433.26h-20V94.97c0-11.43 9.3-20.73 20.73-20.73h422.54c11.43 0 20.73 9.3 20.73 20.73z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
        <path
          d="M501.18 84.24h20v443.99h-20z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
        <path
          d="M289.18 243.82h444v20h-444zM206.29 899.23h-50c-5.52 0-10-4.48-10-10v-338c0-5.52 4.48-10 10-10h50c5.52 0 10 4.48 10 10v338c0 5.52-4.48 10-10 10zm-40-20h30v-318h-30zM867.71 899.24h-50c-5.52 0-10-4.48-10-10V551.55c0-5.52 4.48-10 10-10h50c5.52 0 10 4.48 10 10v337.69c0 5.52-4.48 10-10 10zm-40-20h30V561.55h-30z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
        <path
          d="M126.29 949.45c-2.65 0-5.2-1.05-7.07-2.93a9.99 9.99 0 0 1-2.93-7.07v-50.22c0-5.52 4.48-10 10-10h771.42c5.52 0 10 4.48 10 10v50c0 5.52-4.48 10-10 10zm10-50.22v30.22l751.42-.21v-30H136.29z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
        <path
          d="M867.71 949.76h-50c-5.52 0-10-4.48-10-10v-.53c0-5.52 4.48-10 10-10h50c5.52 0 10 4.48 10 10v.53c0 5.52-4.48 10-10 10z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default Balcony;
