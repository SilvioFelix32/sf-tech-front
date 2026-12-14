import { CSSProperties, useState } from "react";
import { MdOutlineLightMode, MdDarkMode } from "react-icons/md";
import { useTheme } from "../../../hooks/useTheme";
//styles
import { Button, Wrapper } from "./styled";

interface ThemeToggleProps {
  styles?: CSSProperties;
  fullWidth?: boolean;
  showLabel?: boolean;
  menuList?: boolean;
}

export function ThemeToggle({
  styles,
  fullWidth = false,
  showLabel = false,
  menuList = false,
}: ThemeToggleProps) {
  const [isDarkModeEnabled, setIsDarkModeEnabled] = useState(false);
  const { setTheme } = useTheme();

  function toggleTheme() {
    const newTheme = isDarkModeEnabled ? "light" : "dark";
    setIsDarkModeEnabled(!isDarkModeEnabled);
    setTheme(newTheme);
  }

  return (
    <Wrapper style={styles} $fullWidth={fullWidth} $menuList={menuList}>
      <Button
        type="button"
        onClick={toggleTheme}
        $fullWidth={fullWidth}
        $menuList={menuList}
      >
        {isDarkModeEnabled ? <MdOutlineLightMode /> : <MdDarkMode />}
        {showLabel || menuList ? (
          <span>{isDarkModeEnabled ? "Modo claro" : "Modo escuro"}</span>
        ) : null}
      </Button>
    </Wrapper>
  );
}
