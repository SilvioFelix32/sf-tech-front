import { BiUser } from "react-icons/bi";
import { FiX } from "react-icons/fi";
import { useAuth } from "../../../hooks/useAuth";
//components
import {
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
} from "@coreui/react";
//styles
import "@coreui/coreui/dist/css/coreui.min.css";
import { Button, Svg, Text, Wrapper } from "./styles";
import { useRouter } from "next/router";

interface SignInButtonProps {
  fullWidth?: boolean;
}

export const SignInButton = ({ fullWidth = false }: SignInButtonProps) => {
  const router = useRouter();
  const { user, logOut } = useAuth();

  async function handleSingOut() {
    await logOut();
  }

  return user ? (
    <Wrapper $fullWidth={fullWidth}>
      <CDropdown className="Wrapper">
        <CDropdownToggle className="Button">
          <Button $fullWidth={fullWidth}>
            <Svg>
              <BiUser />
            </Svg>
            <Text style={{ textTransform: "uppercase" }}>
              {user.name?.split("")[0] ?? "U"}
              {user.lastName?.split("")[0] ?? "S"}
            </Text>
          </Button>
        </CDropdownToggle>
        <CDropdownMenu className="DropMenu">
          <CDropdownItem
            onClick={() => router.push("/account")}
            className="OptionBtn"
          >
            Minha Conta
          </CDropdownItem>
          <CDropdownItem onClick={handleSingOut} className="OptionBtn">
            Sair <FiX />
          </CDropdownItem>
        </CDropdownMenu>
      </CDropdown>
    </Wrapper>
  ) : (
    <>
      <Button $fullWidth={fullWidth} onClick={() => router.push("/auth/signIn")}>
        <Svg>
          <BiUser />
        </Svg>
        Entrar
      </Button>
    </>
  );
};
