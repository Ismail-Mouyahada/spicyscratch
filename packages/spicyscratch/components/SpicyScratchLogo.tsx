import "./SpicyScratchLogo.scss";

// Nouveau logo icon pour SpicyScratch - design moderne avec "SS" stylisé
const LogoIcon = () => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="SpicyScratchLogo-icon"
  >
    {/* Design moderne avec des formes géométriques représentant "SS" */}
    <path
      d="M8 12 C8 8, 12 6, 16 8 C20 10, 20 14, 18 18 C16 22, 12 24, 8 22"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 18 C24 14, 28 12, 32 14 C36 16, 36 20, 34 24 C32 28, 28 30, 24 28"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Accent décoratif - étoile/pétale */}
    <circle cx="20" cy="20" r="2" fill="currentColor" />
    <path
      d="M20 8 L21 12 L25 12 L21.5 14.5 L23 18 L20 16 L17 18 L18.5 14.5 L15 12 L19 12 Z"
      fill="currentColor"
      opacity="0.6"
    />
  </svg>
);

// Nouveau texte "Spicy Scratch" stylisé
const LogoText = () => (
  <svg
    viewBox="0 0 300 50"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    className="SpicyScratchLogo-text"
  >
    <text
      x="0"
      y="35"
      fontSize="32"
      fontWeight="700"
      fill="currentColor"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="1"
    >
      Spicy Scratch
    </text>
  </svg>
);

type LogoSize = "xs" | "small" | "normal" | "large" | "custom" | "mobile";

interface LogoProps {
  size?: LogoSize;
  withText?: boolean;
  style?: React.CSSProperties;
  /**
   * If true, the logo will not be wrapped in a Link component.
   * The link prop will be ignored as well.
   * It will merely be a plain div.
   */
  isNotLink?: boolean;
}

export const SpicyScratchLogo = ({
  style,
  size = "small",
  withText,
}: LogoProps) => {
  return (
    <div className={`SpicyScratchLogo is-${size}`} style={style}>
      <LogoIcon />
      {withText && <LogoText />}
    </div>
  );
};
