// Isometric career blocks under a night sky, filling the left half of the home page.
// Converted from the Claude Design mock (MockHomeSplit); decorative only.
// Each career bar is grouped as .illustration-bar so it lifts on hover (see globals.css).
// The design's scene is 600x900; the viewBox adds 100 units of sky either side
// (extra stars, and the arrow runs on to the edge) so it can fill a half-screen
// panel on 16:9 screens. Beside the content (1120px and up) the panel is never
// wider than 800x900, so the scene fills it and only that extra sky is trimmed
// on narrower panels. As a banner on smaller screens it's centred.
export default function HomeIllustration() {
  return (
    <svg
      viewBox="-100 0 800 900"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="absolute left-0 top-1/2 block h-auto w-full -translate-y-1/2 min-[1120px]:inset-0 min-[1120px]:h-full min-[1120px]:translate-y-0"
    >
      {/* Extra sky either side of the original 600-wide scene, so it can fill a half-screen panel */}
      <circle cx="-81" cy="337" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-14" cy="115" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-17" cy="579" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-26" cy="512" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-66" cy="12" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="-82" cy="304" r="1" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-95" cy="512" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-70" cy="416" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-51" cy="395" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-15" cy="88" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-85" cy="580" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-60" cy="478" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-6" cy="601" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="-6" cy="387" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="-42" cy="102" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="-26" cy="520" r="1" fill="#f4f1ea" opacity="0.55" />
      <circle cx="668" cy="624" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="671" cy="274" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="665" cy="535" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="677" cy="239" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="694" cy="545" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="695" cy="647" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="622" cy="503" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="684" cy="477" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="695" cy="568" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="655" cy="325" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="668" cy="500" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="629" cy="311" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="608" cy="163" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="662" cy="545" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="629" cy="276" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="663" cy="533" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <path d="M-58 132 Q-58 140 -50 140 Q-58 140 -58 148 Q-58 140 -66 140 Q-58 140 -58 132 Z" fill="#f2c14e" />
      <path d="M-24 424 Q-24 430 -18 430 Q-24 430 -24 436 Q-24 430 -30 430 Q-24 430 -24 424 Z" fill="#f4f1ea" />
      <path d="M648 292 Q648 300 656 300 Q648 300 648 308 Q648 300 640 300 Q648 300 648 292 Z" fill="#f4f1ea" />
      <path d="M676 554 Q676 560 682 560 Q676 560 676 566 Q676 560 670 560 Q676 560 676 554 Z" fill="#f2c14e" />
      <circle cx="341" cy="164" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="59" cy="84" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="384" cy="606" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="229" cy="48" r="1" fill="#f4f1ea" opacity="0.55" />
      <circle cx="438" cy="81" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="574" cy="444" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="136" cy="238" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="73" cy="600" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="60" cy="236" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="146" cy="306" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="563" cy="130" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="583" cy="195" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="202" cy="391" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="74" cy="587" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="220" cy="518" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="447" cy="331" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="474" cy="380" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="194" cy="259" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="317" cy="547" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="469" cy="304" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="130" cy="534" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="360" cy="165" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="50" cy="89" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="331" cy="358" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="518" cy="603" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="105" cy="286" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="76" cy="72" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="327" cy="601" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="301" cy="405" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="33" cy="482" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="129" cy="515" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="304" cy="142" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="417" cy="410" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="180" cy="469" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="294" cy="150" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="295" cy="435" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="399" cy="246" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="190" cy="164" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="248" cy="22" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="196" cy="279" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="159" cy="439" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="589" cy="336" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="537" cy="65" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="582" cy="411" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="413" cy="116" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="420" cy="73" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="223" cy="461" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="358" cy="625" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="10" cy="590" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="113" cy="382" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="82" cy="222" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="162" cy="268" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="382" cy="495" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="509" cy="487" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="329" cy="97" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="360" cy="281" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="175" cy="538" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="550" cy="380" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="566" cy="37" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="103" cy="277" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="181" cy="374" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="564" cy="524" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="238" cy="637" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="420" cy="242" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="514" cy="374" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="38" cy="296" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="208" cy="629" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="367" cy="383" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="114" cy="242" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="355" cy="219" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="11" cy="500" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="96" cy="132" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="214" cy="499" r="1" fill="#f4f1ea" opacity="0.55" />
      <circle cx="350" cy="98" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="484" cy="421" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="172" cy="184" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="164" cy="614" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="159" cy="636" r="2" fill="#f4f1ea" opacity="0.55" />
      <circle cx="368" cy="169" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="144" cy="31" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="115" cy="549" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="454" cy="209" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="267" cy="227" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="256" cy="610" r="1.4" fill="#f4f1ea" opacity="0.55" />
      <circle cx="567" cy="439" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="372" cy="479" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="539" cy="440" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="554" cy="165" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="29" cy="460" r="1" fill="#f4f1ea" opacity="0.8" />
      <circle cx="14" cy="163" r="1" fill="#f4f1ea" opacity="0.35" />
      <circle cx="494" cy="133" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="343" cy="540" r="2" fill="#f4f1ea" opacity="0.8" />
      <circle cx="504" cy="118" r="2" fill="#f4f1ea" opacity="0.35" />
      <circle cx="264" cy="205" r="1.4" fill="#f4f1ea" opacity="0.35" />
      <circle cx="110" cy="529" r="1.4" fill="#f4f1ea" opacity="0.8" />
      <circle cx="38" cy="74" r="1.4" fill="#f4f1ea" opacity="0.55" />
      {/* Ringed planet: the whole ring is drawn behind the planet, then its near half
          again in front, cut along the ring's tilt, so the far side passes behind */}
      <g transform="translate(-280 40)">
        <clipPath id="big-planet-ring-front">
          <path d="M280 215.89 L600 136.11 L600 376 L280 376 Z" />
        </clipPath>
        <ellipse cx="440" cy="176" rx="132" ry="23" fill="none" stroke="#f2c14e" strokeWidth="5" transform="rotate(-14 440 176)" />
        <circle cx="440" cy="170" r="84" fill="#e8553d" />
        <circle cx="412" cy="144" r="19" fill="#f26b52" />
        <circle cx="466" cy="202" r="12" fill="#d2452f" />
        <circle cx="452" cy="132" r="8" fill="#f26b52" />
        <g clipPath="url(#big-planet-ring-front)">
          <ellipse cx="440" cy="176" rx="132" ry="23" fill="none" stroke="#f2c14e" strokeWidth="5" transform="rotate(-14 440 176)" />
        </g>
      </g>
      <circle cx="392" cy="52" r="20" fill="#f4f1ea" />
      <circle cx="401" cy="45" r="17" fill="#1c2b22" />
      <g transform="translate(70 372)">
        <clipPath id="small-planet-ring-front">
          <path d="M-40 14.56 L40 -14.56 L40 40 L-40 40 Z" />
        </clipPath>
        <ellipse rx="26" ry="6" fill="none" stroke="#f6b89a" strokeWidth="3" transform="rotate(-20)" />
        <circle r="14" fill="#e9e2f4" />
        <path d="M-14 0 A14 14 0 0 0 14 0 Z" fill="#c9bde3" />
        <g clipPath="url(#small-planet-ring-front)">
          <ellipse rx="26" ry="6" fill="none" stroke="#f6b89a" strokeWidth="3" transform="rotate(-20)" />
        </g>
      </g>
      <line x1="236" y1="96" x2="296" y2="70" stroke="#f4f1ea" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
      <line x1="276" y1="79" x2="316" y2="61" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <circle cx="318" cy="60" r="3.5" fill="#fffdf9" />
      <path d="M262 25 Q262 34 271 34 Q262 34 262 43 Q262 34 253 34 Q262 34 262 25 Z" fill="#f2c14e" />
      <path d="M432 51 Q432 58 439 58 Q432 58 432 65 Q432 58 425 58 Q432 58 432 51 Z" fill="#f4f1ea" />
      <path d="M586 187 Q586 196 595 196 Q586 196 586 205 Q586 196 577 196 Q586 196 586 187 Z" fill="#f2c14e" />
      <path d="M38 292 Q38 300 46 300 Q38 300 38 308 Q38 300 30 300 Q38 300 38 292 Z" fill="#f4f1ea" />
      <path d="M122 513 Q122 520 129 520 Q122 520 122 527 Q122 520 115 520 Q122 520 122 513 Z" fill="#f2c14e" />
      <path d="M300 144 Q300 150 306 150 Q300 150 300 156 Q300 150 294 150 Q300 150 300 144 Z" fill="#f6d9c7" />
      <path d="M470 18 Q470 24 476 24 Q470 24 470 30 Q470 24 464 24 Q470 24 470 18 Z" fill="#f6d9c7" />
      <path d="M30 114 Q30 120 36 120 Q30 120 30 126 Q30 120 24 120 Q30 120 30 114 Z" fill="#f2c14e" />
      <g transform="translate(-34 -128) scale(1.24)">
      <ellipse cx="290" cy="840" rx="250" ry="38" fill="#14201a" />
      <g className="illustration-bar">
      {/* 2018 */}
        <polygon points="110,560 180,595.0 110,630 40,595.0" fill="#dfe7d5" />
        <polygon points="40,595.0 110,630 110,760 40,725.0" fill="#b9c9b8" />
        <polygon points="110,630 180,595.0 180,725.0 110,760" fill="#9fb59e" />
        <text transform="matrix(1 0.5 0 1 54 703.0)" style={{ fontWeight: 800, fontSize: "17px", letterSpacing: ".02em" }} fill="#5f7a5f">2018</text>
        <g transform="matrix(1 0.5 0 1 40 595.0)">
        <rect x="12" y="20" width="46" height="7" rx="3.5" fill="#f4f8f1" opacity="0.8" />
        <rect x="12" y="36" width="46" height="7" rx="3.5" fill="#f4f8f1" opacity="0.8" />
        <rect x="12" y="52" width="46" height="7" rx="3.5" fill="#f4f8f1" opacity="0.8" />
        </g>
      </g>
      <g className="illustration-bar">
      {/* 2019 */}
        <polygon points="188,498 258,533.0 188,568 118,533.0" fill="#f6d9c7" />
        <polygon points="118,533.0 188,568 188,778 118,743.0" fill="#e9b99c" />
        <polygon points="188,568 258,533.0 258,743.0 188,778" fill="#d99d7c" />
        <text transform="matrix(1 0.5 0 1 132 721.0)" style={{ fontWeight: 800, fontSize: "17px", letterSpacing: ".02em" }} fill="#a0603e">2019</text>
        <g transform="matrix(1 0.5 0 1 118 533.0)">
        <circle cx="18" cy="24" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="39" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="54" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="69" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="84" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="99" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="114" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="129" r="3.2" fill="#fbe9dd" />
        <circle cx="18" cy="144" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="24" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="39" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="54" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="69" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="84" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="99" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="114" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="129" r="3.2" fill="#fbe9dd" />
        <circle cx="30" cy="144" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="24" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="39" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="54" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="69" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="84" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="99" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="114" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="129" r="3.2" fill="#fbe9dd" />
        <circle cx="42" cy="144" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="24" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="39" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="54" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="69" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="84" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="99" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="114" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="129" r="3.2" fill="#fbe9dd" />
        <circle cx="54" cy="144" r="3.2" fill="#fbe9dd" />
        </g>
      </g>
      <g className="illustration-bar">
      {/* 2022 */}
        <polygon points="266,436 336,471.0 266,506 196,471.0" fill="#e9e2f4" />
        <polygon points="196,471.0 266,506 266,796 196,761.0" fill="#c9bde3" />
        <polygon points="266,506 336,471.0 336,761.0 266,796" fill="#ab9bd0" />
        <text transform="matrix(1 0.5 0 1 210 739.0)" style={{ fontWeight: 800, fontSize: "17px", letterSpacing: ".02em" }} fill="#6e5c98">2022</text>
        <g transform="matrix(1 0.5 0 1 196 471.0)">
        <rect x="10" y="22" width="50" height="62" rx="5" fill="#463768" />
        <polyline points="16,72 26,58 34,66 44,44 54,36" fill="none" stroke="#f2c14e" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="10" y="100" width="50" height="5" rx="2.5" fill="#f3effa" />
        <rect x="10" y="114" width="50" height="5" rx="2.5" fill="#f3effa" />
        <rect x="10" y="128" width="50" height="5" rx="2.5" fill="#f3effa" />
        </g>
      </g>
      <g className="illustration-bar">
      {/* 2024 */}
        <polygon points="344,374 414,409.0 344,444 274,409.0" fill="#f4f1ea" />
        <polygon points="274,409.0 344,444 344,814 274,779.0" fill="#ddd5c4" />
        <polygon points="344,444 414,409.0 414,779.0 344,814" fill="#c4b9a4" />
        <text transform="matrix(1 0.5 0 1 288 757.0)" style={{ fontWeight: 800, fontSize: "17px", letterSpacing: ".02em" }} fill="#8a7d66">2024</text>
        <g transform="matrix(1 0.5 0 1 274 409.0)">
        <rect x="10" y="22" width="50" height="46" rx="5" fill="#26302a" />
        <rect x="17" y="48" width="7" height="14" fill="#e8553d" />
        <rect x="29" y="40" width="7" height="22" fill="#f2c14e" />
        <rect x="41" y="32" width="7" height="30" fill="#7fb069" />
        <rect x="10" y="82" width="50" height="46" rx="5" fill="#26302a" />
        <circle cx="35" cy="105" r="15" fill="#e9e2f4" />
        <path d="M35 105 L35 90 A15 15 0 0 1 49.3 109.6 Z" fill="#e8553d" />
        </g>
      </g>
      <g className="illustration-bar">
      {/* 2025 */}
        <polygon points="422,312 492,347.0 422,382 352,347.0" fill="#3f8a66" />
        <polygon points="352,347.0 422,382 422,832 352,797.0" fill="#2f6b4f" />
        <polygon points="422,382 492,347.0 492,797.0 422,832" fill="#24533d" />
        <text transform="matrix(1 0.5 0 1 366 775.0)" style={{ fontWeight: 800, fontSize: "17px", letterSpacing: ".02em" }} fill="#bfe0cc">2025</text>
        <g transform="matrix(1 -0.5 0 1 422 382)">
        <rect x="8" y="26" width="54" height="96" rx="6" fill="#14201a" stroke="#7fb069" strokeWidth="2.5" />
        <rect x="15" y="90" width="8" height="22" rx="1.5" fill="#7fb069" />
        <rect x="27" y="74" width="8" height="38" rx="1.5" fill="#7fb069" />
        <rect x="39" y="56" width="8" height="56" rx="1.5" fill="#f2c14e" />
        <rect x="51" y="36" width="8" height="76" rx="1.5" fill="#f2c14e" />
        <rect x="12" y="146" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="162" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="178" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="194" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="210" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="226" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="242" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="258" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="274" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="290" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="306" width="46" height="4" rx="2" fill="#24533d" />
        <rect x="12" y="322" width="46" height="4" rx="2" fill="#24533d" />
        </g>
        <g transform="matrix(1 0.5 0 1 352 347.0)">
        <rect x="10" y="24" width="50" height="76" rx="5" fill="#14201a" />
        <circle cx="17" cy="30" r="1.8" fill="#e8553d" />
        <circle cx="23" cy="30" r="1.8" fill="#f2c14e" />
        <circle cx="29" cy="30" r="1.8" fill="#7fb069" />
        <rect x="16" y="38" width="20" height="5" rx="2.5" fill="#f2c14e" />
        <rect x="16" y="50" width="34" height="5" rx="2.5" fill="#bfe0cc" />
        <rect x="22" y="62" width="26" height="5" rx="2.5" fill="#7fb069" />
        <rect x="22" y="74" width="18" height="5" rx="2.5" fill="#e8553d" />
        <rect x="16" y="86" width="30" height="5" rx="2.5" fill="#bfe0cc" />
        <rect x="10" y="118" width="50" height="20" rx="4" fill="#24533d" />
        <circle cx="19" cy="128" r="3" fill="#7fb069" />
        <rect x="28" y="126" width="24" height="4" rx="2" fill="#3f8a66" />
        <rect x="10" y="144" width="50" height="20" rx="4" fill="#24533d" />
        <circle cx="19" cy="154" r="3" fill="#f2c14e" />
        <rect x="28" y="152" width="24" height="4" rx="2" fill="#3f8a66" />
        <rect x="10" y="170" width="50" height="20" rx="4" fill="#24533d" />
        <circle cx="19" cy="180" r="3" fill="#7fb069" />
        <rect x="28" y="178" width="24" height="4" rx="2" fill="#3f8a66" />
        </g>
      </g>
      <path d="M-71 677 L28 560 L104 470 L132 510 L184 404 L212 444 L262 340 L290 380 L340 276 L368 316 L430 196" fill="none" stroke="#14201a" strokeWidth="16" strokeLinejoin="miter" strokeLinecap="square" opacity="0.6" />
      <path d="M-71 677 L28 560 L104 470 L132 510 L184 404 L212 444 L262 340 L290 380 L340 276 L368 316 L430 196" fill="none" stroke="#f2c14e" strokeWidth="9" strokeLinejoin="miter" strokeLinecap="square" />
      <polygon points="452,166 446,214 412,192" fill="#f2c14e" />
      </g>
    </svg>
  )
}
