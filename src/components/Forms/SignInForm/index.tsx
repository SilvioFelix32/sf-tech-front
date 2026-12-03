import { useForm } from "react-hook-form";
import { PasswordInput } from "./Password";
import { useSignIn } from "../../../hooks/useSignIn";
import { IUser } from "../../../interfaces";

//styles
import {
  Wrapper,
  Content,
  Column,
  Input,
  Button,
  Title,
  ErrorText,
  Registration,
  Text,
  RouterButton,
} from "./styles";

export function SignInForm() {
  const {
    password,
    error,
    isPasswordIncorrect,
    setPassword,
    handleSignIn,
    handleUserError,
    goToForgotPassword,
    goToSignUp,
  } = useSignIn();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IUser>();

  return (
    <Wrapper onSubmit={handleSubmit(handleSignIn)}>
      <Title>Entre com seu email e senha</Title>
      {isPasswordIncorrect ? (
        <Content>
          <Column>
            <ErrorText>{handleUserError(error)}</ErrorText>
          </Column>
        </Content>
      ) : null}
      <Content>
        <Column>
          <Text>Email</Text>
          <Input
            type="email"
            {...register("email", {
              required: "Campo 'Email' não pode estar vazio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Insira um email válido",
              },
            })}
            placeholder="Email"
          />
          {errors.email && (
            <ErrorText style={{ marginTop: "10px" }}>
              {errors.email.message}
            </ErrorText>
          )}
        </Column>
      </Content>
      <Content>
        <Column>
          <Text>Senha</Text>
          <PasswordInput password={password} setPassword={setPassword} />
        </Column>
        <RouterButton
          type="button"
          onClick={goToForgotPassword}
        >
          Esqueceu sua senha?
        </RouterButton>
      </Content>
      <Content>
        <Column>
          <Button type="submit">Entrar</Button>
        </Column>
      </Content>
      <Registration>
        Não tem uma conta?
        <RouterButton type="button" onClick={goToSignUp}>
          Cadastrar.
        </RouterButton>
      </Registration>
    </Wrapper>
  );
}
