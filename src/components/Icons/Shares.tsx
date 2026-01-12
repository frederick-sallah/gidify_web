type IconProps = {
  width: number;
  height: number;
  color: string;
};

const SharesIcon = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 682.667 682.667"
    >
      <defs>
        <clipPath id="a" clipPathUnits="userSpaceOnUse">
          <path d="M0 512h512V0H0Z" data-original={color}></path>
        </clipPath>
      </defs>
      <g
        fill="none"
        stroke={color}
        strokeMiterlimit="10"
        strokeWidth="30"
        clipPath="url(#a)"
        transform="matrix(1.33333 0 0 -1.33333 0 682.667)"
      >
        <path
          d="M286 494.943V286h208.943C481.406 394.561 394.562 481.405 286 494.943Z"
          data-original={color}
        ></path>
        <path
          d="M226 494.943C107.61 480.18 15 378.388 15 256 15 123.451 123.451 15 256 15c40.395 0 78.459 9.979 111.86 27.608L226 226Z"
          data-original={color}
        ></path>
        <path
          d="M494.943 226H302.015L417.069 77.074c41.499 37.591 70.588 90.497 77.874 148.926Z"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default SharesIcon;
