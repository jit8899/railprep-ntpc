export default function Landscape() {
  const trees = (start: number, base: number, count: number, size: number, fill: string) =>
    Array.from({ length: count }, (_, i) => {
      const h = size * (0.32 + ((i * 17) % 29) / 30);
      return (
        <path
          key={i}
          transform={
            "translate(" +
            (start + i * size * 0.28) +
            " " +
            (base - 6 * Math.sin(i / 4)) +
            ") scale(" +
            h / 50 +
            ")"
          }
          d="M0 -50L-7 -31H-4L-10 -21H-6L-13 -8H-9L-15 2H15L9 -8H13L6 -21H10L4 -31H7Z"
          fill={fill}
        />
      );
    });
  return (
    <svg
      viewBox="0 0 1250 210"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      className="landscape"
    >
      <defs>
        <linearGradient id="sky" x2=".2" y2="1">
          <stop stopColor="#796cd9" />
          <stop offset=".48" stopColor="#efaaaa" />
          <stop offset=".76" stopColor="#ffcb98" />
          <stop offset="1" stopColor="#f8b196" />
        </linearGradient>
        <linearGradient id="wash">
          <stop stopColor="#37268d" />
          <stop offset=".21" stopColor="#4432aa" stopOpacity=".99" />
          <stop offset=".35" stopColor="#5141be" stopOpacity=".9" />
          <stop offset=".60" stopColor="#7353ca" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="metal" x2=".02" y2="1">
          <stop stopColor="#f3f3ff" />
          <stop offset=".3" stopColor="#dadff8" />
          <stop offset=".66" stopColor="#b3bce5" />
          <stop offset=".84" stopColor="#8a9dcf" />
          <stop offset="1" stopColor="#535f9c" />
        </linearGradient>
        <linearGradient id="nose" x2=".9" y2=".23">
          <stop stopColor="#ffdaaa" />
          <stop offset=".36" stopColor="#fff6ed" />
          <stop offset=".67" stopColor="#dee6ff" />
          <stop offset="1" stopColor="#9aaade" />
        </linearGradient>
        <linearGradient id="blue" x2=".5" y2="1">
          <stop stopColor="#3573ef" />
          <stop offset=".42" stopColor="#1f48b5" />
          <stop offset="1" stopColor="#15245d" />
        </linearGradient>
        <linearGradient id="glass" x2=".5" y2=".85">
          <stop stopColor="#101941" />
          <stop offset=".65" stopColor="#344475" />
          <stop offset="1" stopColor="#172548" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="#ffeab8" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffb476" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1250" height="210" fill="url(#sky)" />
      <circle cx="696" cy="84" r="159" fill="url(#glow)" />
      <circle cx="696" cy="84" r="55" fill="#ffedb3" />
      <g fill="#ffdccb" opacity=".65">
        <path d="M381 51Q433 45 465 46Q501 29 526 41Q554 26 580 45L656 49L551 51Z" />
        <path d="M865 35L912 31Q951 11 986 26Q1014 23 1031 31L1124 33Z" />
        <path d="M567 75L610 70Q644 59 658 69L764 73Z" />
        <path d="M1045 53L1141 49Q1161 33 1190 41Q1239 9 1288 40V54Z" />
      </g>
      <path
        fill="#cc91b1"
        d="M260 98L383 76L443 101L486 73L510 80L549 61L565 71L574 70L625 92L649 87L665 97L696 84L747 99L796 75L805 79L847 51L880 72L920 65L957 92L1012 53L1043 65L1109 40L1155 65L1199 55L1250 30V210H260Z"
      />
      <path
        fill="#a574b0"
        d="M203 77L342 96L368 84L427 110L462 100L479 105L540 85L555 82L616 122L655 109L673 111L719 92L749 105L834 84L889 86L966 99L1105 64L1149 75L1250 54V210H203Z"
      />
      <path
        fill="#7957a9"
        d="M300 102L371 80L417 103L455 102L485 120L525 108L569 117L597 126L657 111L676 113L736 134L819 103L936 116L1100 80L1154 91L1250 55V210H300Z"
      />
      <path
        fill="#54428e"
        d="M330 105L420 99L496 142L547 129L578 142L630 133L687 156L822 118L1250 79V210H320Z"
      />
      {trees(421, 156, 38, 26, "#51408b")}
      <g fill="none" stroke="#513c79" strokeLinecap="round" strokeWidth="1.8">
        <path d="M586 42q6 -1 9 4q2 -6 9 -7m14 -14q5 -1 7 3q3 -5 8 -5m23 29q5 -1 7 3q2 -5 7 -5m-140 -21q3 -1 6 3q2 -4 6 -5" />
      </g>
      <g stroke="#403673" fill="none">
        {[842, 1011, 1160].map((x, i) => (
          <g key={x} transform={"translate(" + x + " 0)"} strokeWidth={3 - i * 0.5}>
            <path d="M0 161V-5M6 161V-5M0 8H-64L0 27M0 33H-18L0 20" />
            <path strokeWidth="1" d="M0 0l6 10L0 20L6 30L0 40L6 50L0 60" />
          </g>
        ))}
        <path
          d="M534 -3Q682 7 842 8Q937 17 1011 8Q1091 19 1160 8L1270 15M561 3L842 27L1011 34L1160 40L1260 44M784 -3L795 22M902 13L902 29M1094 14L1094 37"
          opacity=".85"
          strokeWidth="1.2"
        />
      </g>
      <g stroke="#262252" strokeWidth="3" fill="none">
        <path d="M882 52L920 40L899 30M886 30H912M1117 71L1147 51L1125 39M1113 39H1136" />
      </g>
      <path d="M473 191L1251 109V210H434Z" fill="#1a1945" />
      <path d="M517 201L1250 117V121L517 210ZM632 210L1250 133V136L643 210Z" fill="#7666ab" />
      <path d="M448 192L1250 107V111L465 199Z" fill="#e3a889" />
      <path d="M447 191L1250 109V111L447 198Z" fill="#292659" />
      <path d="M611 190L1250 114V116L604 195Z" fill="#d2b4c9" />
      <path d="M656 163L1250 99V109L693 181L650 177Z" fill="#11143d" />
      <path d="M729 42Q762 39 792 45L1251 75V108L741 165Z" fill="url(#metal)" />
      <path d="M772 45L1251 75V78L783 53Z" fill="#fff8ed" />
      <path d="M772 56L1251 80V83L775 64Z" fill="#234fb2" />
      <path d="M768 117L1252 98V102L768 141Z" fill="url(#blue)" />
      <path d="M750 143L1250 103L1250 105L750 149Z" fill="#a34442" />
      <path d="M748 155L1250 107V112L748 169Z" fill="#253c8a" />
      {[
        [807, 988, 6],
        [1013, 1131, 6],
        [1148, 1231, 6],
        [1244, 1300, 4],
      ].map(([a, b, n]) => (
        <g key={a}>
          {Array.from({ length: n }, (_, i) => {
            const w = (b - a) / n,
              x = a + i * w,
              u = 1 - (x - 806) * 0.00155,
              y = 71 + (x - 807) * 0.032;
            return (
              <g key={i}>
                <rect x={x} y={y} rx={3 * u} width={w * 0.83} height={35 * u} fill="#4c5888" />
                <rect
                  x={x + 1}
                  y={y + 1}
                  rx={2 * u}
                  width={w * 0.83 - 2}
                  height={35 * u - 2}
                  fill="url(#glass)"
                />
                <path
                  fill="#90afe5"
                  opacity=".27"
                  d={
                    "M" +
                    (x + 2) +
                    " " +
                    (y + 2) +
                    "h" +
                    w * 0.65 +
                    "l-" +
                    w * 0.65 +
                    " " +
                    u * 20 +
                    "Z"
                  }
                />
              </g>
            );
          })}
          <path
            d={
              "M" +
              (b + 2) +
              " " +
              (45 + (b - 770) * 0.065) +
              "l7 1v" +
              (113 - (b - 770) * 0.176) +
              "l-6 1Z"
            }
            fill="#182756"
          />
          <path
            d={
              "M" +
              (b + 11) +
              " " +
              (53 + (b - 770) * 0.064) +
              "l" +
              (a < 1000 ? 11 : 5) +
              " 1v" +
              (96 - (b - 770) * 0.15) +
              "h-" +
              (a < 1000 ? 11 : 5) +
              "Z"
            }
            fill="#234790"
          />
        </g>
      ))}
      <path d="M780 59L797 60L798 152L780 154Z" fill="#164795" stroke="#172f70" />
      <rect x="783" y="70" width="11" height="33" rx="3" fill="#151835" />
      <path
        d="M743 43Q716 40 697 48Q677 53 650 81L600 129Q583 147 591 164L606 178L668 180Q731 176 769 162L772 74Q769 49 743 43Z"
        fill="url(#nose)"
      />
      <path d="M592 159Q611 177 675 175L767 154L767 166Q708 181 652 182L605 180Z" fill="#142357" />
      <path
        d="M736 45Q763 47 768 71L768 159L695 174Q718 166 723 134L733 74Q736 50 694 51Q714 42 736 45Z"
        fill="url(#blue)"
      />
      <path
        d="M727 52Q738 54 737 66L730 100Q728 112 711 115L634 117Q615 118 624 107L668 65Q682 52 698 52Z"
        fill="#1a2354"
      />
      <path
        d="M719 56Q731 55 729 67L722 100Q721 108 706 109L636 111Q627 111 634 104L674 66Q686 56 698 56Z"
        fill="url(#glass)"
      />
      <path d="M639 102L675 67Q688 54 716 57L656 101Z" fill="#8798c1" opacity=".55" />
      <path d="M751 66Q758 65 762 76V104L741 110L746 72Z" fill="#151e44" />
      <path d="M745 116L766 108V122L739 132Z" fill="#527ae0" />
      <path
        d="M624 119L710 119Q725 119 717 132L700 152Q693 161 673 161L609 157Q591 154 601 141Z"
        fill="#eef0ff"
      />
      <path d="M604 135L639 140Q663 144 712 127L700 144Q662 159 597 145Z" fill="url(#blue)" />
      <path
        d="M604 136L625 140L614 144L599 142ZM680 141L706 131L697 141L679 146Z"
        fill="#ffefad"
        stroke="#fffefa"
        strokeWidth="1.8"
      />
      <path d="M616 159L678 160L663 170L602 166Z" fill="#2e3366" />
      <path d="M639 113L682 94M684 113L717 95" stroke="#121933" fill="none" strokeWidth="2" />
      <rect x="686" y="60" width="29" height="4" rx="2" fill="#fcd493" />
      <path
        d="M659 126a5 5 0 1 1 -10 0a5 5 0 1 1 10 0"
        fill="#ffab50"
        stroke="#264bac"
        strokeWidth="2"
      />
      {trees(395, 212, 22, 45, "#282357")}
      {trees(1000, 214, 18, 62, "#191741")}
      {trees(1158, 210, 8, 78, "#12143a")}
      <path d="M0 208L0 0H1250V210H0Z" fill="url(#wash)" />
    </svg>
  );
}
