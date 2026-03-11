type IconProps = {
  width: number;
  height: number;
  color: string;
};

const UploadIcon = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 39 39"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.37502 15.5C7.99316 15.5102 7.16163 15.5526 6.49931 15.7279C3.48487 16.5261 1.42108 19.2278 1.50233 22.2694C1.52587 23.1504 1.86125 24.2393 2.53201 26.417C4.14629 31.658 6.85928 36.2077 12.9369 37.2993C14.0541 37.5 15.3112 37.5 17.8255 37.5L21.1745 37.5C23.6888 37.5 24.9459 37.5 26.0631 37.2993C32.1407 36.2077 34.8537 31.658 36.468 26.417C37.1388 24.2393 37.4742 23.1504 37.4977 22.2694C37.579 19.2278 35.5152 16.5261 32.5007 15.7279C31.8384 15.5526 31.0069 15.5102 29.625 15.5"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M19.5 1.5L19.5 23.5M19.5 1.5C20.4368 1.5 21.1488 2.3762 22.5729 4.1286L24.5 6.5M19.5 1.5C18.5633 1.5 17.8512 2.3762 16.4271 4.1286L14.5 6.5"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default UploadIcon;
