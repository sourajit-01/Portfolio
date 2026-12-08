function Point({ cross = false }: { cross?: boolean }) {
  return cross
    ? <path d="M-6 0H6M0-6V6" stroke="currentColor" strokeWidth="1" />
    : <circle r="2.5" fill="currentColor" />
}

export function HeroArt() {
  return <svg className="hero-art" viewBox="0 0 570 515" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="keys-board" x1="4%" y1="0%" x2="83%" y2="100%">
        <stop stopColor="#fffaf0"/><stop offset="1" stopColor="#e7c6a9"/>
      </linearGradient>
      <linearGradient id="keys-orange" x1="0%" y1="0%" x2="98%" y2="82%">
        <stop stopColor="#ff8a49"/><stop offset=".58" stopColor="#fc622d"/><stop offset="1" stopColor="#e74822"/>
      </linearGradient>
      <linearGradient id="keys-dark" x2="99%" y2="100%">
        <stop stopColor="#50413a"/><stop offset="1" stopColor="#211512"/>
      </linearGradient>
      <radialGradient id="keys-halo">
        <stop stopColor="#ff9b68" stopOpacity=".36"/><stop offset="1" stopColor="#ff9b68" stopOpacity="0"/>
      </radialGradient>
      <filter id="keys-shadow" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="17"/></filter>
      <pattern id="keys-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#924d35" opacity=".26"/></pattern>
    </defs>
    <ellipse cx="306" cy="252" rx="260" ry="231" fill="url(#keys-halo)"/>
    <path d="M92 163V94h68m315 27V94h-63M82 349v65h67m309 0h49v-66" fill="none" stroke="#ab7257" strokeOpacity=".45"/>
    <path d="M103 113h97v43h-97zM435 351h61v48h-61z" fill="url(#keys-dots)"/>
    <g color="#be5738">
      <g transform="translate(91 163)"><Point cross/></g><g transform="translate(476 121)"><Point cross/></g>
      <g transform="translate(82 349)"><Point cross/></g><g transform="translate(507 348)"><Point cross/></g>
      <g transform="translate(465 150)"><Point/></g><g transform="translate(104 207)"><Point/></g>
    </g>
    <ellipse cx="301" cy="366" rx="164" ry="45" fill="#783719" opacity=".24" filter="url(#keys-shadow)"/>
    <g transform="translate(290 252) matrix(.91 .37 -.91 .37 0 0)">
      <rect x="-144" y="-95" width="306" height="217" rx="22" transform="translate(36 36)" fill="#9c6448" />
      <rect x="-144" y="-95" width="306" height="217" rx="22" transform="translate(27 27)" fill="#b18165" />
      <rect x="-144" y="-95" width="306" height="217" rx="22" fill="url(#keys-board)" stroke="#eed9c4" strokeWidth="2"/>
      <rect x="-130" y="-81" width="278" height="189" rx="15" fill="none" stroke="#92634b" strokeOpacity=".34"/>
      <path d="M-119 91h57m-57-6h37m190-153h28m-20 7h20" stroke="#956449" strokeOpacity=".45" strokeWidth="2"/>
      <g transform="translate(-101 -48)">
        <rect width="149" height="117" rx="16" transform="translate(25 25)" fill="#7f2d16" opacity=".23"/>
        <rect width="149" height="117" rx="16" transform="translate(12 12)" fill="#ad2e16"/>
        <rect width="149" height="117" rx="16" fill="url(#keys-orange)" stroke="#ff9f6b" strokeWidth="2.3"/>
        <path d="M15 32V21a6 6 0 0 1 6-6h18" stroke="#ffba92" strokeWidth="2.5" fill="none" opacity=".67"/>
        <text x="74.5" y="76" textAnchor="middle" fill="#32160f" fontSize="45" fontWeight="700" fontFamily="var(--mono)">C++</text>
      </g>
      <g transform="translate(66 -49)">
        <rect width="60" height="51" rx="9" transform="translate(10 10)" fill="#170e0b"/>
        <rect width="60" height="51" rx="9" fill="url(#keys-dark)" stroke="#56453c"/>
        <text x="30" y="34" textAnchor="middle" fill="#ffebd9" fontSize="24" fontFamily="var(--mono)">{'{ }'}</text>
      </g>
      <g transform="translate(66 18)">
        <rect width="60" height="51" rx="9" transform="translate(10 10)" fill="#b08267"/>
        <rect width="60" height="51" rx="9" fill="#fbecda" stroke="#fff3e6" strokeWidth="2"/>
        <path d="M20 26h20m-8-7 8 7-8 7" fill="none" stroke="#a44428" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>
  </svg>
}
