import PropTypes from "prop-types";

import { CardImage, Container } from "./styles";
import { CartButton } from "../CartButton";
import { userCart } from "../../hooks/CartContext";

export function CardProduct({ product }) {
	const { putProductInCart } = userCart();

	return (
		<Container>
			<CardImage src={product.url} alt={product.name} />
			<div>
				<p>{product.name}</p>
				<strong>{product.currencyValue}</strong>
			</div>
			<CartButton onClick={() => putProductInCart(product)} />
		</Container>
	);
}

CardProduct.propType = {
	product: PropTypes.object,
};
