import { useNavigate, useResolvedPath } from "react-router-dom";
import { UserCircleIcon, ShoppingCartIcon } from "@phosphor-icons/react";
import { useUser } from "../../hooks/UserContext";

import {
	Container,
	HeaderLink,
	LinkContainer,
	Logout,
	Navigation,
	Options,
	Profile,
	Content,
} from "./styles";

export function Header() {
	const navigate = useNavigate();
	const { logout, userInfo } = useUser();

	const { pathname } = useResolvedPath();

	function logoutUser() {
		logout();
		navigate("/Login");
	}

	return (
		<Container>
			<Content>
				<Navigation>
					<div>
						<HeaderLink to={"/"} $isActive={pathname === "/"}>
							Home
						</HeaderLink>
						<hr />
						<HeaderLink to={"/cardapio"} $isActive={pathname === "/cardapio"}>
							Cardapio
						</HeaderLink>
					</div>
				</Navigation>
				<Options>
					<Profile>
						<UserCircleIcon color="#ffff" size={25} />
						<div>
							<p>
								Olá, <span>{userInfo.name}</span>
							</p>
						</div>
						<Logout onClick={logoutUser}>Sair</Logout>
					</Profile>

					<LinkContainer>
						<ShoppingCartIcon color="#ffff" size={25} />
						<HeaderLink to={"/carrinho"}>Carrinho</HeaderLink>
					</LinkContainer>
				</Options>
			</Content>
		</Container>
	);
}
