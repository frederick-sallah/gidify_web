type IconProps = {
  width: number;
  height: number;
  color: string;
};

const DashboardIcon = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
    >
      <g>
        <path
          d="M460.8 153.6H358.4a38.24 38.24 0 0 0-12.8 2.196V38.4c0-21.174-17.226-38.4-38.4-38.4H204.8c-21.174 0-38.4 17.226-38.4 38.4v245.396a38.24 38.24 0 0 0-12.8-2.196H51.2c-21.174 0-38.4 17.226-38.4 38.4v179.2c0 7.069 5.731 12.8 12.8 12.8h460.8c7.069 0 12.8-5.731 12.8-12.8V192c0-21.174-17.226-38.4-38.4-38.4zM38.4 320c0-7.058 5.742-12.8 12.8-12.8h102.4c7.058 0 12.8 5.742 12.8 12.8v166.4h-128V320zM192 38.4c0-7.058 5.742-12.8 12.8-12.8h102.4c7.058 0 12.8 5.742 12.8 12.8v448H192zm281.6 448h-128V192c0-7.058 5.742-12.8 12.8-12.8h102.4c7.058 0 12.8 5.742 12.8 12.8z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default DashboardIcon;
