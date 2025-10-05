import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { api } from "../../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../hooks/UserContext";

import Logo from "../../assets/logo.svg";

import { Button } from "../../components/Button";

import {
	Container,
	Form,
	InputContainer,
	LeftContainer,
	RightContainer,
	Title,
	Link,
} from "./styles";

export function Login() {
	const navigate = useNavigate();
	const { putUserData } = useUser();
	const schema = yup
		.object({
			email: yup
				.string()
				.email("Digite um e-mail válido")
				.required("Digite seu e-mail"),
			password: yup
				.string()
				.min(6, "A senha deve ter pelo menos 6 caracteres")
				.required("Digite sua senha"),
		})
		.required();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(schema),
	});

	console.log(errors);

	const onSubmit = async (data) => {
		const { data: userData } = await toast.promise(
			api.post("/session", {
				email: data.email,
				password: data.password,
			}),
			{
				pending: "Verificando os dados",
				success: {
					render() {
						setTimeout(() => {
							if (userData?.admin) {
								navigate("/admin/pedidos");
							} else {
								navigate("/");
							}
						}, 2000);

						return " Seja Bem-vindo(a)";
					},
				},
				error: "Email ou Senha Incorretos",
			},
		);

		putUserData(userData);
	};

	return (
		<div>
			<Container>
				<LeftContainer>
					<img src={Logo} alt="logo-devburger" />
				</LeftContainer>
				<RightContainer>
					<Title>
						Olá, seja bem vindo ao <span> Dev Burguer!</span>
						<br />
						Acesse com seu <span> Login e senha.</span>
					</Title>
					<Form onSubmit={handleSubmit(onSubmit)}>
						<InputContainer>
							{/* biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
							<label>Email</label>
							<input type="email" {...register("email")} />
							<p>{errors?.email?.message}</p>
						</InputContainer>

						<InputContainer>
							{/* biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
							<label>Senha</label>
							<input type="password" {...register("password")} />
							<p>{errors?.password?.message}</p>
						</InputContainer>

						<Button type="submit">Entrar</Button>
					</Form>
					<p>
						Não possui conta? <Link to="/cadastro"> Clique aqui.</Link>
					</p>
				</RightContainer>
			</Container>
		</div>
	);
}
