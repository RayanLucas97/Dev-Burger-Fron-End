import { navLinks } from "./navLinks";
import Logo from "../../assets/Logo.svg";
import { Container, NavLink, NavLinkContainer, Footer } from "./styles";
import { useUser } from "../../hooks/UserContext";
import { SignOutIcon } from "@phosphor-icons/react";
import { useResolvedPath } from "react-router-dom";

export function SideNavAdmin() {
	const { logout } = useUser();
	const { pathname } = useResolvedPath();

	return (
		<Container>
			<img src={Logo} alt="Hamburger Logo DevBuger" />

			<NavLinkContainer>
				{navLinks.map((link) => (
					<NavLink
						key={link.id}
						to={link.path}
						$isActive={pathname === link.path}
					>
						{link.icon}
						{link.label}
					</NavLink>
				))}
			</NavLinkContainer>
			<Footer>
				<NavLink to="/login" onClick={logout}>
					<SignOutIcon />
					<span>Sair</span>
				</NavLink>
			</Footer>
		</Container>
	);
}
