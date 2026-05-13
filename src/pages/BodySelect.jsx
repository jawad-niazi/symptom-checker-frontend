import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UseLang } from "../i18n/LanguageContext";

// ─── SHARED SVG CONSTANTS ─────────────────────────────
const SVG_VIEWBOX = "0 0 335 461";
const SVG_IMG_WIDTH = 335;
const SVG_IMG_HEIGHT = 461;

// ─── SHARED SVG STYLES ───────────────────────────────
const regionStyles = `
  .region {
    fill: transparent;
    stroke: transparent;
    transition: fill 0.15s, stroke 0.15s;
    cursor: pointer;
    pointer-events: all;
  }
  .region:hover {
    fill: rgba(59,130,246,0.18) !important;
    stroke: #3b82f6 !important;
    stroke-width: 2;
  }
  .region.sel {
    fill: rgba(59,130,246,0.30) !important;
    stroke: #2563eb !important;
    stroke-width: 2.5;
  }
`;

// ─── FRONT SVG ───────────────────────────────────────
const BodyFront = ({ selectedIds, onSelect }) => (
  <svg
    className="w-full h-auto block"
    viewBox={SVG_VIEWBOX}
    preserveAspectRatio="xMidYMid meet"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
  >
    <style>{regionStyles}</style>

    <image
      x="0"
      y="0"
      width={SVG_IMG_WIDTH}
      height={SVG_IMG_HEIGHT}
      preserveAspectRatio="xMidYMid meet"
      xlinkHref="/body-front.png"
    />

    <g id="body_front" transform="translate(85, 5) scale(1.04)">

      {/* Head */}
      <path
        id="head"
        className={`region${selectedIds.includes("head") ? " sel" : ""}`}
        onClick={() => onSelect("head")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M92.0652 1.31573L86.1863 0H82.3522L78.0069 1.31573L73.6615 4.73664L70.5943 8.94699L69.0606 14.4731L68.2938 19.736V24.2095L67.4973 28.1567C67.4973 28.1567 66.4707 27.6441 65.9933 28.1567C64.8681 29.3649 65.5059 32.4566 65.5059 32.4566L66.5016 36.6446L67.4973 40.8325C68.6921 41.6556 70.5943 43.45 70.5943 43.45L71.48 46.0675L72.9735 52.3494C72.9735 52.3494 75.5424 54.8482 78.0069 55.2608C80.4713 55.6734 84.397 55.2608 84.397 55.2608H89.5092L94.8784 53.9199L98.3633 51.8259L99.4778 46.8401L101.35 43.45L103.568 42.1035L104.846 37.8931L105.612 34.9985L106.635 30.525C106.635 30.525 106.473 28.6172 105.612 28.1567C104.541 27.5837 102.801 29.4724 102.801 29.4724L103.568 23.0234V17.8549L102.801 14.4731L100.5 8.94699L97.433 4.73664L92.0652 1.31573Z"
      />

      {/* Chest */}
      <path
        id="chest"
        className={`region${selectedIds.includes("chest") ? " sel" : ""}`}
        onClick={() => onSelect("chest")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M101.48 64.6049L110.578 71.1391L116.725 77.1139L119.676 85.2397V94.5605L117.463 103.881L115.742 112.963L109.84 111.529L101.48 109.617L91.8897 108.183H79.5949L68.5295 109.617L55.0051 112.963V103.881L53.2838 94.5605L51.3166 85.2397L56.2346 77.3529L62.1361 71.1391L68.5295 64.6049C68.5295 64.6049 76.7134 68.2148 82.8687 68.4085C89.9197 68.6304 94.842 68.4085 101.48 64.6049Z"
      />

      {/* Abdomen */}
      <path
        id="abdomen"
        className={`region${selectedIds.includes("abdomen") ? " sel" : ""}`}
        onClick={() => onSelect("abdomen")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M68.7753 111.768L55.251 115.592L56.9723 124.435L58.2018 130.649L57.71 137.102L55.7428 146.661L55.251 156.46L53.7756 161.479L68.7753 168.41L81.3161 171.278H93.3651L104.431 168.41L117.463 161.479L116.234 153.831L114.512 144.749L112.545 132.8L114.512 123.479L116.234 115.592L104.431 111.768L93.3651 109.856H81.3161L68.7753 111.768Z"
      />

      {/* Right Shoulder */}
      <path
        id="right-shoulder"
        className={`region${selectedIds.includes("right-shoulder") ? " sel" : ""}`}
        onClick={() => onSelect("right-shoulder")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M49.7515 71.0307L57.3669 67.6902L62.4438 65.7812L61.9361 69.1218L54.9982 76.6655L52.1309 80.5038L49.2635 85.3015L50.5669 91.2988L51.6095 95.6168L53.1735 101.614V108.811C53.4342 110.65 53.1735 113.12 53.1735 113.504C53.1735 113.888 53.0866 117.367 52.6522 118.406L33.6236 106.892V101.614V97.5359L34.1449 92.978V88.66L35.7089 84.5819L37.5336 80.5038L40.6616 76.6655L45.0929 73.7869L49.7515 71.0307Z"
      />

      {/* Left Shoulder */}
      <path
        id="left-shoulder"
        className={`region${selectedIds.includes("left-shoulder") ? " sel" : ""}`}
        onClick={() => onSelect("left-shoulder")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M121.368 71.9702L114.427 68.6298L111.438 66.721L111.936 70.5386L117.532 76.168L120.089 81.4454L121.368 86.7227V92L120.857 96.0779L119.322 102.555L118.81 109.031C118.555 110.87 117.532 115.364 117.532 115.748C117.532 116.132 118.384 118.307 118.81 119.346L138.337 106.806V102.555V98.2164V93.4444L137.481 89.1496L136.345 85.3319L134.352 81.0371L130.865 77.2195L126.88 73.8791L121.368 71.9702Z"
      />

      {/* Right Arm */}
      <path
        id="right-arm"
        className={`region${selectedIds.includes("right-arm") ? " sel" : ""}`}
        onClick={() => onSelect("right-arm")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M52.8371 120.293L32.2306 108.069L30.6455 113.448L27.9085 129.902L25.4252 136.249L20.6064 145.717L17.7268 163.808V177.987L15.4918 189.562L13.2568 196.163L9.5318 200.225L6.05511 204.794L4.06844 209.872L1.5851 216.98L-1.14441e-05 220.027C-1.14441e-05 220.23 2.42521 221.794 3.17021 220.525L4.56511 219.519L6.30345 217.742L7.79346 213.426H8.78679L7.79346 219.519C7.21401 223.835 6.55178 233.025 6.55178 233.228C6.55178 233.431 6.8829 234.667 7.04845 235.259L8.53846 236.274L10.2768 235.005L13.0085 220.788H13.5051L11.6241 238.559L14.266 240.571L16.2368 238.559L17.7268 221.55H18.9685L18.7202 236.528L20.6064 238.559L22.6935 236.528L23.066 228.658L23.4385 220.788H24.4319L25.3618 230.793L27.6602 233.237L28.6535 229.674V204.794L27.6602 200.225V194.639L29.0604 190.211L30.6455 186.299L32.2306 180.432L33.8157 176.521L35.4008 172.609L37.5143 168.698L40.1562 162.341L41.7413 157.452L42.798 154.029L43.8548 148.651V142.295L45.4399 136.249L47.5534 132.027L50.7236 124.693L52.8371 120.293Z"
      />

      {/* Left Arm */}
      <path
        id="left-arm"
        className={`region${selectedIds.includes("left-arm") ? " sel" : ""}`}
        onClick={() => onSelect("left-arm")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M119.124 120.083L139.467 107.129L140.993 111.545L142.01 115.96L144.045 128.716L145.072 132.551L146.588 136.075L148.622 140.49L150.249 143.924L151.673 147.849L153.199 155.208V160.114V163.548L154.216 175.813L155.234 181.219L156.475 189.88L158.809 196.503L162.7 200.578L166.331 205.164L168.406 210.258L171 217.391V219.174C171 219.378 170.481 219.768 170.222 219.938H167.887L166.072 218.155L164.515 213.825H163.478L163.997 220.448C164.602 224.778 165.812 233.49 165.812 233.694C165.812 233.897 165.467 235.137 165.294 235.732L163.737 236.75L161.922 235.477L159.068 221.212H158.55L159.587 239.553L157.512 240.571L155.696 239.043L154.14 221.976H152.843L153.103 237.005L151.546 238.534L148.953 237.005L148.174 221.212H147.137L146.588 231.25L144.553 233.212L142.727 230.76V205.164L143.765 200.578V194.974L142.727 189.625L141.171 185.549L139.615 181.219L137.799 176.888L136.502 173.067L133.908 168.227L131.833 162.878L130.536 157.529L128.98 153.453L128.202 149.123L127.424 142.754L126.386 137.66L124.83 133.074L121.977 126.706L119.124 120.083Z"
      />

      {/* Right Leg */}
      <path
        id="right-leg"
        className={`region${selectedIds.includes("right-leg") ? " sel" : ""}`}
        onClick={() => onSelect("right-leg")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M73.0112 212.849L65.8062 209.56L59.5618 207.211L53.3174 204.392L46.9358 201.629L45.4491 205.452L43.9623 213.577L42.9711 218.835L42.1528 225.526V232.217V239.386V243.687V247.988V252.29V257.423L40.4932 263.282L39.9976 266.628L39.502 270.929L39.0064 274.753L38.4062 280.463V284.815L35.0417 291.002L31.5726 300.561L29.5119 311.414V322.537L30.006 335.594V341.881V348.652L31.2435 357.357L32.0682 360.781V365.082V369.383L30.5815 372.729L28.5991 377.03L29.0947 380.376V384.199L28.5991 387.067L27.608 390.412L26.1212 394.714L21.6609 403.794L20.1742 408.574V412.875L21.6609 414.787L24.6344 418.132L27.608 419.566L29.5903 421L33.1171 419.566L35.5373 420.522L39.9976 420.044L41.4844 416.221L43.4667 412.397L44.9535 408.096V404.75L43.9623 401.405L44.9535 396.148L45.3241 392.802V389.934V386.111V379.42L45.4491 373.207L45.3241 367.513L46.2121 358.808L47.4806 351.07L48.9182 342.619L50.2654 337.362L51.3961 332.105L53.3784 325.891L55.3608 318.245L56.195 309.642L57.1213 298.84L58.1361 291.7L59.3255 285.267L61.8034 280.463L64.5953 272.725L67.0158 260.34L68.246 255.635L69.2372 252.768L70.7239 248.944L76.671 232.217L79.1489 226.959L80.6356 221.224L82.1224 217.401L73.0112 212.849Z"
      />

      {/* Left Leg */}
      <path
        id="left-leg"
        className={`region${selectedIds.includes("left-leg") ? " sel" : ""}`}
        onClick={() => onSelect("left-leg")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M103.942 210.567L124.888 202.042L125.368 205.331L126.809 209.09L128.25 217.078L129.211 222.247L130.004 228.825V235.403V242.451V246.68V250.908V255.137V260.184L131.612 265.944L132.093 269.233L132.573 273.462L133.053 277.221L133.635 282.835V287.114L136.896 293.196L140.258 302.594L142.256 313.264V324.199L141.777 337.036V343.217V349.873L140.577 358.431L139.778 361.797V366.026V370.254L141.219 373.544L143.14 377.772L142.66 381.061V384.82L143.14 387.64L144.101 390.929L145.542 395.157L149.865 404.085L151.306 408.784V413.012L149.865 414.892L146.983 418.181L144.101 419.59L142.18 421L138.761 419.59L136.416 420.53L132.093 420.06L130.652 416.301L128.73 412.542L127.289 408.314V405.025L128.25 401.736L127.289 396.567L126.93 393.278V390.459V386.7V380.122L126.809 374.013L126.93 368.415L126.069 359.857L124.84 352.25L123.447 343.942L122.141 338.773L121.045 333.605L119.124 327.497L117.202 319.979L116.394 311.521L115.496 300.902L114.512 293.882L113.36 287.558L110.958 282.835L108.252 275.228L105.906 263.052L104.713 258.426L103.753 255.607L102.312 251.848L96.5477 235.403L94.1461 230.234L92.705 224.596L91.264 220.837L90.7837 216.608L103.942 210.567Z"
      />

    </g>
  </svg>
);

// ─── BACK SVG ────────────────────────────────────────
const BodyBack = ({ selectedIds, onSelect }) => (
  <svg
    className="w-full h-auto block"
    viewBox={SVG_VIEWBOX}
    preserveAspectRatio="xMidYMid meet"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
  >
    <style>{regionStyles}</style>

    <image
      x="0"
      y="0"
      width={SVG_IMG_WIDTH}
      height={SVG_IMG_HEIGHT}
      preserveAspectRatio="xMidYMid meet"
      xlinkHref="/body-back.png"
    />

    <g id="body_back" transform="translate(97, 5) scale(1.01)">

      {/* Head Back */}
      <path
        id="head-back"
        className={`region${selectedIds.includes("head") ? " sel" : ""}`}
        onClick={() => onSelect("head")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M91.442 1.25672L85.5202 0H81.6582L77.2812 1.25672L72.9042 4.52418L69.8146 8.54567L68.2698 13.8239L67.4974 18.8507V23.1236L66.695 26.8937C66.695 26.8937 65.661 26.4041 65.1801 26.8937C64.0467 28.0477 64.6892 31.0008 64.6892 31.0008L65.6921 35.0009L66.695 39.001C67.8985 39.7871 69.8146 41.5011 69.8146 41.5011L70.7067 44.0011L72.2111 50.0013C72.2111 50.0013 74.7988 52.388 77.2812 52.7821C79.7636 53.1762 83.7179 52.7821 83.7179 52.7821H88.8673L94.2757 51.5013L97.7859 49.5013L98.9086 44.7391L100.795 41.5011L103.028 40.2149L104.315 36.1934L105.088 33.4286L106.118 29.1558C106.118 29.1558 105.955 27.3336 105.088 26.8937C104.009 26.3464 102.256 28.1504 102.256 28.1504L103.028 24.883V17.8454L102.256 13.8239L99.9385 8.54567L96.8489 4.52418L91.442 1.25672Z"
      />

      {/* Upper Back */}
      <path
        id="upper-back"
        className={`region${selectedIds.includes("upper-back") ? " sel" : ""}`}
        onClick={() => onSelect("upper-back")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M101.226 63.0016L110.752 69.8733L117.189 76.1569L120.279 84.7026V94.505L117.961 104.307L116.159 113.858L109.98 112.35L101.226 110.34L91.1845 108.832H78.3111L66.725 110.34L52.5641 113.858V104.307L50.7619 94.505L48.7021 84.7026L53.8515 76.4083L60.0308 69.8733L66.725 63.0016C66.725 63.0016 75.294 66.7979 81.739 67.0017C89.1218 67.2351 94.2757 67.0017 101.226 63.0016Z"
      />

      {/* Lower Back */}
      <path
        id="lower-back"
        className={`region${selectedIds.includes("lower-back") ? " sel" : ""}`}
        onClick={() => onSelect("lower-back")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M66.9824 112.602L52.8216 116.623L54.6239 125.923L55.9112 132.458L55.3963 139.244L53.3365 149.298L52.8216 159.603L51.2768 164.881L66.9824 172.17L80.1134 175.186H92.7293L104.315 172.17L117.961 164.881L116.674 156.838L114.872 147.287L112.812 134.72L114.872 124.918L116.674 116.623L104.315 112.602L92.7293 110.591H80.1134L66.9824 112.602Z"
      />

      {/* Left Shoulder Back */}
      <path
        id="left-shoulder-back"
        className={`region${selectedIds.includes("left-shoulder") ? " sel" : ""}`}
        onClick={() => onSelect("left-shoulder")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M47.6393 70.0018L55.1613 66.5017L60.1759 64.5016L59.6745 68.0017L52.8216 75.9056L49.9894 79.9271L47.1573 84.954L48.4446 91.2375L49.4745 95.7617L51.0193 102.045V109.586C51.2768 111.513 51.0193 114.101 51.0193 114.503C51.0193 114.905 50.9335 118.55 50.5044 119.639L31.7091 107.575V102.045V97.7725L32.2241 92.997V88.4728L33.7689 84.1999L35.5712 79.9271L38.6608 75.9056L43.0378 72.8895L47.6393 70.0018Z"
      />

      {/* Right Shoulder Back */}
      <path
        id="right-shoulder-back"
        className={`region${selectedIds.includes("right-shoulder") ? " sel" : ""}`}
        onClick={() => onSelect("right-shoulder")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M121.823 70.5018L114.836 67.0017L111.827 65.0016L112.328 69.0017L117.961 74.9002L120.536 80.4298L121.823 85.9593V91.4889L121.308 95.7617L119.764 102.548L119.249 109.334C118.991 111.261 117.961 115.97 117.961 116.372C117.961 116.774 118.82 119.053 119.249 120.142L138.906 107.003V102.548V98.0025V93.0024L138.044 88.5022L136.9 84.5021L134.894 80.002L131.384 76.0019L127.372 72.5018L121.823 70.5018Z"
      />

      {/* Left Arm Back */}
      <path
        id="left-arm-back"
        className={`region${selectedIds.includes("left-arm") ? " sel" : ""}`}
        onClick={() => onSelect("left-arm")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50.1466 121.503L30.5895 109.003L29.0851 114.503L26.4875 131.33L24.1306 137.821L19.5572 147.504L16.8242 166.004V180.505L14.703 192.341L12.5818 199.092L9.04646 203.246L5.74681 207.919L3.8613 213.111L1.50441 220.381L7.62939e-06 223.496C7.62939e-06 223.704 2.30174 225.304 3.00881 224.006L4.33268 222.977L5.9825 221.159L7.39664 216.746H8.33939L7.39664 222.977C6.84669 227.39 6.21819 236.789 6.21819 236.996C6.21819 237.204 6.53245 238.468 6.68957 239.073L8.10371 240.112L9.75353 238.814L12.3461 224.275H12.8175L11.0323 242.448L13.5396 244.506L15.4101 242.448L16.8242 225.054H18.0027L17.767 240.371L19.5572 242.448L21.538 240.371L21.8915 232.323L22.2451 224.275H23.1878L24.0704 234.506L26.2518 237.006L27.1945 233.362V207.919L26.2518 203.246V197.534L27.5807 193.005L29.0851 189.005L30.5895 183.005L32.0939 179.005L33.5982 175.004L35.6041 171.004L38.1114 164.504L39.6158 159.504L40.6188 156.004L41.6217 150.504V144.004L43.1261 137.821L45.132 133.503L48.1408 126.003L50.1466 121.503Z"
      />

      {/* Right Arm Back */}
      <path
        id="right-arm-back"
        className={`region${selectedIds.includes("right-arm") ? " sel" : ""}`}
        onClick={() => onSelect("right-arm")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M119.85 121.205L139.909 108.003L141.413 112.503L142.416 117.003L144.422 130.003L145.435 133.912L146.93 137.503L148.935 142.004L150.54 145.504L151.944 149.504L153.449 157.004V162.004V165.504L154.452 178.005L155.455 183.514L156.678 192.341L158.98 199.092L162.816 203.246L166.397 207.919L168.443 213.111L171 220.381V222.198C171 222.406 170.488 222.804 170.233 222.977H167.931L166.141 221.159L164.606 216.746H163.583L164.095 223.496C164.692 227.91 165.885 236.789 165.885 236.996C165.885 237.204 165.544 238.468 165.374 239.073L163.839 240.112L162.049 238.814L159.236 224.275H158.724L159.747 242.968L157.701 244.006L155.911 242.448L154.376 225.054H153.098L153.353 240.371L151.819 241.929L149.261 240.371L148.494 224.275H147.471L146.93 234.506L144.924 236.506L143.123 234.006V207.919L144.146 203.246V197.534L143.123 192.082L141.589 187.928L140.055 183.514L138.264 179.101L136.986 175.206L134.428 170.274L132.382 164.821L131.103 159.369L129.569 155.215L128.802 150.802L128.034 144.311L127.011 139.119L125.477 134.446L122.664 127.955L119.85 121.205Z"
      />

      {/* Left Leg Back */}
      <path
        id="left-leg-back"
        className={`region${selectedIds.includes("left-leg") ? " sel" : ""}`}
        onClick={() => onSelect("left-leg")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M61.1789 214.505L46.1349 208.505L43.6276 217.506L42.6246 223.006L41.6217 230.23V236.506L40.6188 253.506V260.507V265.507L39.6158 271.953L39.1144 276.007L38.1114 281.007V285.007V288.507L36.607 296.008L34.6012 301.508L32.5953 306.508L31.0909 311.008L29.5865 316.008L28.7168 320.623L27.8471 325.238L28.877 337.303V346.602V353.64L29.5865 363.945L30.4218 372.491V381.01V387.01L29.5865 392.01L28.5836 395.363L27.5806 398.51L28.5836 401.01V403.51L23.0675 407.176L21.4104 408.51V410.444L22.566 413.511L25.0733 415.511L27.5806 417.011L30.088 418.511L31.9666 420.011L34.6012 421H38.6608L42.0079 420.011L44.6305 417.511L45.6334 411.51V406.51V403.51L44.6305 400.51L45.6334 396.51V393.01L45.132 390.01L44.129 384.51L44.6305 378.51L45.87 372.491L46.6364 368.009L47.6722 362.509L48.1408 357.509L49.1437 353.64L49.6452 350.009L51.1496 346.602L52.654 342.509L53.6569 339.009L54.1584 335.509L54.6598 330.508V327.008V322.008L55.1613 316.508L55.6628 311.008L56.4262 306.508L57.1672 302.508L58.6716 296.008L61.1789 290.507L63.1204 284.507L64.6652 277.507L65.6921 271.507L66.725 266.507L68.1994 262.007L69.7038 258.507L71.2082 254.006L73.2141 248.006L74.7185 243.506L76.2513 240.006L77.7273 234.506L79.2317 230.506V223.006L71.2082 219.006L61.1789 214.505Z"
      />

      {/* Right Leg Back */}
      <path
        id="right-leg-back"
        className={`region${selectedIds.includes("right-leg") ? " sel" : ""}`}
        onClick={() => onSelect("right-leg")}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M103.804 216.506L124.364 207.861L128.518 223.947L129.805 236.011V250.589V259.135L131.092 268.686L131.865 275.724L132.895 283.767V287.285L134.894 292.507V297.008L137.903 304.125L141.134 314.43L143.921 324.508V336.009L143.419 349.509V356.009V363.009L142.163 372.009V378.51L141.134 385.058V389.51L143.419 394.01V400.01V403.51L150.145 409.438L149.373 412.706L146.798 415.011L143.419 417.011L140.262 419.351L136.9 420.749H130.381L126.973 417.733V412.706L125.685 410.192V405.51L126.973 401.647L125.685 395.112L126.973 388.51L127.874 382.51L126.973 373.51L125.685 365.509L122.859 356.009L120.853 346.351L118.346 339.009L116.842 332.008L115.902 322.725V311.508L114.872 304.125L113.331 299.008L110.824 292.507L108.317 284.507L105.86 271.702L103.804 267.007L101.296 260.507L96.8488 241.541L92.7293 229.979L90.7654 222.506L103.804 216.506Z"
      />

    </g>
  </svg>
);

// ─── LANG TOGGLE ─────────────────────────────────────
const LangToggle = () => {
  const { lang, toggleLang } = UseLang();
  const isUrdu = lang === "ur";
  return (
    <div onClick={toggleLang} className="flex items-center gap-1 cursor-pointer bg-slate-100 p-1 rounded-full border border-slate-200">
      <span className={`px-3 py-1 rounded-full text-[10px] font-bold transition ${!isUrdu ? "bg-blue-600 text-white" : "text-slate-400"}`}>EN</span>
      <span className={`px-3 py-1 rounded-full text-[10px] font-bold transition ${isUrdu ? "bg-blue-600 text-white" : "text-slate-400"}`}>اردو</span>
    </div>
  );
};


// ─── BODY PARTS ───────────────────────────────────────
const bodyParts = [
  { id: "head",            name: "Head",           views: ["front","back"] },
  { id: "chest",           name: "Chest",          views: ["front"]        },
  { id: "abdomen",         name: "Abdomen",        views: ["front"]        },
  { id: "left-arm",        name: "Left Arm",       views: ["front","back"] },
  { id: "right-arm",       name: "Right Arm",      views: ["front","back"] },
  { id: "left-leg",        name: "Left Leg",       views: ["front","back"] },
  { id: "right-leg",       name: "Right Leg",      views: ["front","back"] },
  { id: "upper-back",      name: "Upper Back",     views: ["back"]         },
  { id: "lower-back",      name: "Lower Back",     views: ["back"]         },
  { id: "left-shoulder",   name: "Left Shoulder",  views: ["front","back"] },
  { id: "right-shoulder",  name: "Right Shoulder", views: ["front","back"] },
];

// ─── MAIN ─────────────────────────────────────────────
const BodySelect = () => {
  const navigate  = useNavigate();
  const { t, isUrdu } = UseLang();
 
  const [selectedIds, setSelectedIds] = useState([]);
  const [view,        setView]        = useState("front");
 
  const urduFont     = isUrdu ? { fontFamily: "'Noto Kufi Arabic', sans-serif" } : {};
  const selectedParts = bodyParts.filter((p) => selectedIds.includes(p.id));
 
  const handleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
    const part = bodyParts.find((p) => p.id === id);
    if (part && !part.views.includes(view)) setView(part.views[0]);
  };
 
  const handleContinue = () => {
    if (selectedIds.length > 0) navigate(`/symptoms/${selectedIds.join(",")}`);
  };
 
  const SvgWrapper = ({ children }) => (
    <div className="w-full max-w-[335px] mx-auto">
      {children}
    </div>
  );
 
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
 
      {/* ── TOP NAV ── */}
      <div className="sticky top-0 bg-white border-b border-slate-200 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
 
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">+</div>
            <span className="font-semibold text-slate-800 text-sm" style={urduFont}>{t("nav.appName")}</span>
          </div>
 
          {/* Steps — desktop */}
          <div className="hidden md:flex items-center gap-2 text-xs">
            {[
              { n:"1", key:"steps.bodyPart", active:true  },
              { n:"2", key:"steps.symptoms", active:false },
              { n:"3", key:"steps.results",  active:false },
            ].map((s, i) => (
              <div key={s.n} className="flex items-center gap-1.5">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  s.active ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-400"
                }`}>{s.n}</span>
                <span className={s.active ? "text-blue-600 font-semibold" : "text-slate-400"} style={urduFont}>{t(s.key)}</span>
                {i < 2 && <span className="text-slate-300 mx-1">——</span>}
              </div>
            ))}
          </div>
 
          {/* Steps — mobile badge */}
          <span className="md:hidden text-xs text-slate-400 font-medium" style={urduFont}>
            1/3 · {t("steps.bodyPart")}
          </span>
 
          <LangToggle />
        </div>
      </div>
 
      <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-8">
 
        {/* Heading */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900" style={urduFont}>{t("bodySelect.heading")}</h1>
          <p className="text-slate-500 mt-1 text-sm" style={urduFont}>{t("bodySelect.sub")}</p>
        </div>
 
        {/* ════════════════════════════════════════
            DESKTOP — 3 column layout
        ════════════════════════════════════════ */}
        <div className="hidden md:grid grid-cols-[220px_1fr_260px] gap-5 items-start">
 
          {/* Sidebar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3" style={urduFont}>
              {t("bodySelect.selectPrompt")}
            </p>
            <div className="space-y-0.5">
              {bodyParts.map((part) => (
                <button key={part.id} onClick={() => handleSelect(part.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    selectedIds.includes(part.id) ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"
                  }`} style={urduFont}>
                  {isUrdu ? t(`bodySelect.parts.${part.name}`) : part.name}
                </button>
              ))}
            </div>
          </div>
 
          {/* Body panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center">
            <div className="flex bg-slate-100 rounded-xl p-1 mb-5 border border-slate-200">
              {["front","back"].map((v) => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-6 py-2 rounded-lg text-xs font-bold transition ${
                    view === v ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  }`}>
                  {v === "front" ? "▶ Front" : "◀ Back"}
                </button>
              ))}
            </div>
            <SvgWrapper>
              {view === "front"
                ? <BodyFront selectedIds={selectedIds} onSelect={handleSelect}/>
                : <BodyBack  selectedIds={selectedIds} onSelect={handleSelect}/>}
            </SvgWrapper>
          </div>
 
          {/* Right info panel */}
          <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-2" style={urduFont}>
                {t("bodySelect.selectedLabel")}
                {selectedIds.length > 0 && (
                  <span className="ml-2 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {selectedIds.length}
                  </span>
                )}
              </p>
              <p className="text-sm font-semibold text-slate-800 leading-relaxed" style={urduFont}>
                {selectedParts.length > 0
                  ? selectedParts.map(p => isUrdu ? t(`bodySelect.parts.${p.name}`) : p.name).join(", ")
                  : <span className="text-slate-400 text-base font-normal">{t("bodySelect.noSelection")}</span>}
              </p>
            </div>
 
            <div className="flex-1 bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-[10px] font-bold text-slate.400 uppercase tracking-widest mb-3">How to Select</p>
              <div className="space-y-3">
                {[
                  { n:1, title:"Click on body", desc:"Tap any region on the dummy" },
                  { n:2, title:"Use sidebar",   desc:"Scroll through all 11 parts"  },
                  { n:3, title:"Front / Back",  desc:"Switch to see back regions"   },
                ].map(({n,title,desc}) => (
                  <div key={n} className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{n}</span>
                    <div>
                      <span className="text-sm font-semibold text-slate-700">{title}</span>
                      <span className="text-slate-400"> — </span>
                      <span className="text-sm text-slate-500">{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
 
            <button onClick={handleContinue} disabled={selectedIds.length === 0}
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition ${
                selectedIds.length > 0
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`} style={urduFont}>
              {selectedIds.length > 0
                ? `${t("bodySelect.continueBtn")} (${selectedIds.length}) →`
                : t("bodySelect.selectPrompt")}
            </button>
 
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex gap-2 items-start">
              <span className="text-yellow-500 text-xs mt-0.5">⚠</span>
              <p className="text-xs text-yellow-700" style={urduFont}>{t("disclaimer")}</p>
            </div>
          </div>
        </div>
 
        {/* ════════════════════════════════════════
            MOBILE — stacked layout
        ════════════════════════════════════════ */}
        <div className="md:hidden flex flex-col flex-1 gap-3">
 
          {/* Front / Back toggle */}
          <div className="flex bg-white rounded-xl border border-slate-200 p-1">
            {["front","back"].map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                  view === v ? "bg-blue-600 text-white shadow-sm" : "text-slate-500"
                }`}>
                {v === "front" ? "▶ Front" : "◀ Back"}
              </button>
            ))}
          </div>
 
          {/* Left buttons + Right dummy */}
          <div className="flex gap-2 flex-1">
 
            {/* LEFT — body part buttons */}
            <div
              className="flex flex-col gap-1.5 overflow-y-auto flex-shrink-0"
              style={{ width: "110px", maxHeight: "460px" }}
            >
              {bodyParts.map((part) => (
                <button
                  key={part.id}
                  onClick={() => handleSelect(part.id)}
                  className={`w-full text-left px-2.5 py-2.5 rounded-xl border text-xs font-semibold transition leading-tight ${
                    selectedIds.includes(part.id)
                      ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
                  }`}
                  style={urduFont}
                >
                  {isUrdu ? t(`bodySelect.parts.${part.name}`) : part.name}
                </button>
              ))}
            </div>
 
            {/* RIGHT — body dummy */}
            <div className="flex-1 bg-white rounded-2xl border border-slate-200 flex items-center justify-center overflow-hidden p-2 min-w-0">
              <div className="w-full">
                {view === "front"
                  ? <BodyFront selectedIds={selectedIds} onSelect={handleSelect}/>
                  : <BodyBack  selectedIds={selectedIds} onSelect={handleSelect}/>}
              </div>
            </div>
          </div>
 
          {/* Selected indicator */}
          <div className={`rounded-xl border px-4 py-3 flex items-center justify-between transition-all ${
            selectedIds.length > 0 ? "bg-blue-50 border-blue-200" : "bg-white border-slate-200"
          }`}>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400" style={urduFont}>
                {t("bodySelect.selectedLabel")}
              </p>
              <p className={`text-sm font-bold mt-0.5 truncate ${selectedIds.length > 0 ? "text-blue-700" : "text-slate-400"}`} style={urduFont}>
                {selectedParts.length > 0
                  ? selectedParts.map(p => isUrdu ? t(`bodySelect.parts.${p.name}`) : p.name).join(", ")
                  : t("bodySelect.noSelection")}
              </p>
            </div>
            {selectedIds.length > 0 && (
              <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ml-2">
                {selectedIds.length}
              </span>
            )}
          </div>
 
          {/* Continue */}
          <button onClick={handleContinue} disabled={selectedIds.length === 0}
            className={`w-full py-4 rounded-xl font-bold text-sm transition ${
              selectedIds.length > 0
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`} style={urduFont}>
            {selectedIds.length > 0
              ? `${t("bodySelect.continueBtn")} (${selectedIds.length}) →`
              : t("bodySelect.selectPrompt")}
          </button>
 
          <p className="text-center text-xs text-slate-400 pb-1" style={urduFont}>{t("disclaimer")}</p>
        </div>
 
      </div>
    </div>
  );
};

export default BodySelect;