import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useMinWidth } from "../../hooks/useMinWidth";
import { breakpointValues } from "../../styles/themes/breakpoints";
import { PageWrapper, PageTitle, PageText } from "../../styles/pages/shared";
import { Button } from "../../styles/components";

interface AdminDesktopOnlyGateProps {
  children: ReactNode;
}

export function AdminDesktopOnlyGate({ children }: AdminDesktopOnlyGateProps) {
  const router = useRouter();
  const isDesktopLayout = useMinWidth(breakpointValues.lg);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }

  if (!isDesktopLayout) {
    return (
      <PageWrapper width="100%" padding="24px">
        <PageTitle fontSize="1.35rem" margin="0 0 1rem 0">
          Painel administrativo
        </PageTitle>
        <PageText fontSize="1rem" margin="0 0 1.5rem 0" color="text">
          O painel administrativo só pode ser acessado no navegador desktop (largura
          mínima de {breakpointValues.lg}px). No celular ou tablet, use a loja
          normalmente.
        </PageText>
        <Button width="100%" height="44px" onClick={() => void router.push("/")}>
          Voltar à loja
        </Button>
      </PageWrapper>
    );
  }

  return children;
}