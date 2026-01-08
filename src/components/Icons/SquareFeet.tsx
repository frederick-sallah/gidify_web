type IconProps = {
  width: number;
  height: number;
  color: string;
};

const SquareFeet = ({ width, height, color }: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      viewBox="0 0 48 48"
    >
      <g>
        <path
          d="M46.75.5H1.25C.84.5.5.84.5 1.25v11.27H2V2h24.04v18.31h1.5V13.9H46v21.75H27.54v-7.97h-1.5V46h-12.6V28.65h8.93v-1.5H2.26v1.5h9.69V46H2V20.54H.5v26.21c0 .41.34.75.75.75h45.5c.41 0 .75-.34.75-.75V1.25c0-.41-.34-.75-.75-.75zM27.54 12.4V2H46v10.4zm11.91 24.75V46H34.1v-8.85zm-11.91 0h5.05V46h-5.05zM40.95 46v-8.85H46V46z"
          fill={color}
          opacity="1"
          data-original={color}
        ></path>
      </g>
    </svg>
  );
};

export default SquareFeet;
