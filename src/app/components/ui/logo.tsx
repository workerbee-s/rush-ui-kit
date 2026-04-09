import * as React from "react";

interface LogoProps {
  variant?: "icon" | "full";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function Logo({ variant = "full", className = "", size = "md" }: LogoProps) {
  const [currentTheme, setCurrentTheme] = React.useState<"light" | "dark">("dark");

  React.useEffect(() => {
    // Check initial theme
    const checkTheme = () => {
      const isLight = document.documentElement.hasAttribute("data-theme") &&
        document.documentElement.getAttribute("data-theme") === "light";
      setCurrentTheme(isLight ? "light" : "dark");
    };

    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const sizeClasses = {
    sm: variant === "icon" ? "h-8 w-8" : "h-12",
    md: variant === "icon" ? "h-10 w-10" : "h-16",
    lg: variant === "icon" ? "h-12 w-12" : "h-20",
    xl: variant === "icon" ? "h-16 w-16" : "h-24",
  };

  if (variant === "icon") {
    return (
      <div className={`${sizeClasses[size]} ${className}`}>
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <rect x="60" y="222" width="280" height="18" rx="0" fill="currentColor" opacity="0.15"/>
          <line x1="60" y1="222" x2="340" y2="222" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
          <line x1="60" y1="240" x2="340" y2="240" stroke="currentColor" strokeWidth="1.5" opacity="0.4"/>
          <line x1="80"  y1="231" x2="104" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          <line x1="116" y1="231" x2="140" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          <line x1="152" y1="231" x2="176" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          <line x1="188" y1="231" x2="212" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          <line x1="224" y1="231" x2="248" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          <line x1="260" y1="231" x2="278" y2="231" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
          
          <circle cx="80" cy="231" r="11" fill="#00b4a6"/>
          <circle cx="80" cy="231" r="19" fill="none" stroke="#00b4a6" strokeWidth="1.5" opacity="0.3"/>
          
          <ellipse cx="142" cy="218" rx="12" ry="8" fill="currentColor" opacity="0.35"/>
          <ellipse cx="124" cy="210" rx="14" ry="9" fill="currentColor" opacity="0.2"/>
          
          <rect x="162" y="136" width="46" height="11" rx="5" fill="#e63946"/>
          <circle cx="176" cy="141" r="3.5" fill="#ff9999" opacity="0.9"/>
          <circle cx="196" cy="141" r="3.5" fill="#ff9999" opacity="0.9"/>
          
          <g transform="rotate(-4, 196, 210)">
            <rect x="148" y="150" width="72" height="62" rx="5" fill="#00b4a6"/>
            <rect x="148" y="174" width="68" height="7"  rx="0" fill="#00d4c4" opacity="0.4"/>
            <rect x="156" y="158" width="38" height="20" rx="3" fill="#050e12" opacity="0.45"/>
            <rect x="194" y="161" width="7"  height="22" rx="2" fill="#ffffff"/>
            <rect x="186" y="169" width="23" height="7"  rx="2" fill="#ffffff"/>
            <rect x="216" y="142" width="36" height="70" rx="5" fill="#00d4c4"/>
            <rect x="222" y="151" width="22" height="22" rx="2" fill="#050e12" opacity="0.6"/>
            <rect x="146" y="204" width="10" height="5"  rx="1" fill="#0a2020"/>
            <circle cx="172" cy="222" r="13" fill="#030c10"/>
            <circle cx="172" cy="222" r="6"  fill="#00b4a6"/>
            <path d="M164 214 A10 10 0 0 1 180 214" fill="none" stroke="#00d4c4" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
            <circle cx="228" cy="222" r="13" fill="#030c10"/>
            <circle cx="228" cy="222" r="6"  fill="#00b4a6"/>
            <path d="M220 214 A10 10 0 0 1 236 214" fill="none" stroke="#00d4c4" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
          </g>
          
          <line x1="254" y1="160" x2="278" y2="159" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.5"/>
          <line x1="254" y1="173" x2="274" y2="172" stroke="currentColor" strokeWidth="2"   strokeLinecap="round" opacity="0.35"/>
          <line x1="254" y1="186" x2="270" y2="185" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2"/>
          
          <rect x="290" y="214" width="44" height="36" rx="9" fill="#e63946"/>
          <rect x="298" y="220" width="5"  height="24" rx="1" fill="#ffffff"/>
          <rect x="321" y="220" width="5"  height="24" rx="1" fill="#ffffff"/>
          <rect x="298" y="230" width="28" height="5"  rx="1" fill="#ffffff"/>
          <polygon points="312,254 306,249 318,249" fill="#e63946"/>
          <rect x="290" y="214" width="44" height="36" rx="9" fill="none" stroke="#e63946" strokeWidth="1.5" opacity="0.3"/>
        </svg>
      </div>
    );
  }

  // Full logo with theme awareness
  return (
    <div className={`${sizeClasses[size]} w-auto ${className}`}>
      <svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <text x="72" y="180" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="112" fontWeight="100" letterSpacing="-3" fill={currentTheme === "light" ? "#0d1b2e" : "#f0f4f4"}>ru</text>
        <text x="340" y="180" fontFamily="'Helvetica Neue',Helvetica,Arial,sans-serif" fontSize="112" fontWeight="100" letterSpacing="-3" fill="#00b4a6">sh</text>
        
        <rect x="72" y="204" width="430" height="16" fill={currentTheme === "light" ? "#dce8e6" : "#112028"} stroke="none"/>
        <line x1="72" y1="204" x2="502" y2="204" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" opacity={currentTheme === "light" ? "0.5" : "0.7"}/>
        <line x1="72" y1="220" x2="502" y2="220" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" opacity={currentTheme === "light" ? "0.5" : "0.7"}/>
        <line x1="112" y1="212" x2="136" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="152" y1="212" x2="176" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="192" y1="212" x2="216" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="232" y1="212" x2="256" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="272" y1="212" x2="296" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="312" y1="212" x2="336" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="352" y1="212" x2="376" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="392" y1="212" x2="416" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        <line x1="432" y1="212" x2="444" y2="212" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        
        <circle cx="112" cy="212" r="8"  fill="#00b4a6" stroke="none"/>
        <circle cx="112" cy="212" r="14" fill="none" stroke="#00b4a6" strokeWidth="1.2" opacity="0.35"/>
        
        <ellipse cx="197" cy="200" rx="9"  ry="6" fill={currentTheme === "light" ? "#777777" : "#888888"} opacity={currentTheme === "light" ? "0.45" : "0.65"}/>
        <ellipse cx="180" cy="193" rx="11" ry="7" fill={currentTheme === "light" ? "#999999" : "#aaaaaa"} opacity={currentTheme === "light" ? "0.25" : "0.35"}/>
        
        <g transform="rotate(-4,259,183)">
          <rect x="224" y="108" width="38" height="8" rx="4" fill="#e63946" stroke="none"/>
          <circle cx="235" cy="112" r="2.5" fill="#ff9999" opacity="0.9"/>
          <circle cx="249" cy="112" r="2.5" fill="#ff9999" opacity="0.9"/>
          <rect x="210" y="117" width="72" height="66" rx="4" fill="#00b4a6" stroke="none"/>
          <rect x="210" y="144" width="68" height="5"  fill="#00d4c4" opacity="0.4" stroke="none"/>
          <rect x="218" y="124" width="32" height="16" rx="2" fill="#050e12" opacity="0.45" stroke="none"/>
          <rect x="250" y="150" width="5"  height="16" rx="1" fill="#ffffff" stroke="none"/>
          <rect x="244" y="156" width="17" height="5"  rx="1" fill="#ffffff" stroke="none"/>
          <rect x="278" y="110" width="28" height="73" rx="4" fill="#00d4c4" stroke="none"/>
          <rect x="282" y="117" width="18" height="18" rx="2" fill="#050e12" opacity="0.6" stroke="none"/>
          <rect x="208" y="177" width="8"  height="4"  rx="1" fill="#0a2020" stroke="none"/>
          <circle cx="232" cy="183" r="10" fill="#030c10" stroke="none"/>
          <circle cx="232" cy="183" r="5"  fill="#00b4a6" stroke="none"/>
          <circle cx="290" cy="183" r="10" fill="#030c10" stroke="none"/>
          <circle cx="290" cy="183" r="5"  fill="#00b4a6" stroke="none"/>
          <line x1="308" y1="123" x2="332" y2="122" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="2"   strokeLinecap="round" opacity={currentTheme === "light" ? "0.7" : "0.7"}/>
          <line x1="308" y1="133" x2="330" y2="132" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1.5" strokeLinecap="round" opacity={currentTheme === "light" ? "0.45" : "0.45"}/>
          <line x1="308" y1="143" x2="328" y2="142" stroke={currentTheme === "light" ? "#0d1b2e" : "#ffffff"} strokeWidth="1"   strokeLinecap="round" opacity={currentTheme === "light" ? "0.2" : "0.2"}/>
        </g>
        
        <rect x="444" y="196" width="40" height="32" rx="8" fill="#e63946" stroke="none"/>
        <rect x="451" y="201" width="4"  height="22" rx="1" fill="#ffffff" stroke="none"/>
        <rect x="471" y="201" width="4"  height="22" rx="1" fill="#ffffff" stroke="none"/>
        <rect x="451" y="210" width="24" height="4"  rx="1" fill="#ffffff" stroke="none"/>
        <polygon points="464,232 459,228 469,228" fill="#e63946"/>
      </svg>
    </div>
  );
}