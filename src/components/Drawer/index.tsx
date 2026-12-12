import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { BsXLg } from "react-icons/bs";
import {
  DrawerBackdrop,
  DrawerCloseButton,
  DrawerPanel,
  DrawerTitle,
  DrawerHeader,
  DrawerBody,
} from "./styles";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  /** Panel edge; default `left`. */
  side?: "left" | "right" | "bottom";
  /** Optional id for aria-labelledby when title is set. */
  titleId?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "left",
  titleId = "app-drawer-title",
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === "undefined" || !open) {
    return null;
  }

  return createPortal(
    <DrawerBackdrop
      role="presentation"
      onClick={onClose}
      aria-hidden={!open}
    >
      <DrawerPanel
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        $side={side}
        onClick={(event) => event.stopPropagation()}
      >
        <DrawerHeader>
          {title ? <DrawerTitle id={titleId}>{title}</DrawerTitle> : <span />}
          <DrawerCloseButton
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
          >
            <BsXLg />
          </DrawerCloseButton>
        </DrawerHeader>
        <DrawerBody>{children}</DrawerBody>
      </DrawerPanel>
    </DrawerBackdrop>,
    document.body,
  );
}