import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { api } from "../../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import {
	Container,
	Form,
	InputContainer,
	LeftContainer,
	RightContainer,
	Title,
} from "./styles";

import Logo from "../../assets/logo.svg";

import { Button } from "../../components/Button";
import { Link } from "react-router-dom";

export function Register() {
	const navigate = useNavigate();
	const schema = yup
		.object({
			name: yup.string().required("o nome é obrigatorio"),
			email: yup
				.string()
				.email("Digite um e-mail válido")
				.required("Digite seu e-mail"),
			password: yup
				.string()
				.min(6, "A senha deve ter pelo menos 6 caracteres")
				.required("Digite sua senha"),
			confirmPassword: yup
				.string()
				.oneOf([yup.ref("password")], "As senhas devem ser iguais")
				.required("Confirme sua senha"),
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
		try {
			const { status } = await api.post(
				"/users",
				{
					name: data.name,
					email: data.email,
					password: data.password,
				},
				{
					validateStatus: () => true,
				},
				{
					pending: "Verificando seu dados...",
					success: "Cadastro efetuado com Sucesso !! 👌",
					error: "Algo deu errado! Tente novamente. 🤯",
				},
			);
			if (status === 200 || status === 201) {
				setTimeout(() => {
					navigate("/Login");
				}, 2000);
				toast.success("Conta criada com sucesso");
			} else if (status === 400) {
				toast.error("Email já cadastrado! Faça o login para continuar!");
			} else {
				throw new Error();
			}
		} catch (error) {
			toast.error("falha no sistema! Tente novamente ");
		}
	};

	return (
		<div>
			<Container>
				<LeftContainer>
					<img src={Logo} alt="logo-devburger" />
				</LeftContainer>
				<RightContainer>
					<Title>Criar Conta</Title>
					<Form onSubmit={handleSubmit(onSubmit)}>
						<InputContainer>
							{/* biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
							<label>Nome</label>
							<input type="text" {...register("name")} />
							<p>{errors?.name?.message}</p>
						</InputContainer>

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

						<InputContainer>
							{/* biome-ignore lint/a11y/noLabelWithoutControl: <explanation> */}
							<label>Confirmar Senha</label>
							<input type="password" {...register("confirmPassword")} />
							<p>{errors?.confirmPassword?.message}</p>
						</InputContainer>

						<Button type="submit"> Criar Conta </Button>
					</Form>
					<p>
						Já possui conta? <Link to="/Login"> Clique aqui.</Link>
					</p>
				</RightContainer>
			</Container>
		</div>
	);
}
