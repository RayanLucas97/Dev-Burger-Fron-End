import {
	PaymentElement,
	useStripe,
	useElements,
} from "@stripe/react-stripe-js";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles.css";
import { userCart } from "../../../hooks/CartContext";
import { api } from "../../../services/api";
import { toast } from "react-toastify";

export function CheckoutForm() {
	const { cartProducts, clearCart } = userCart();
	const navigate = useNavigate();
	const stripe = useStripe();
	const elements = useElements();

	const {
		state: { dpmCheckerLink },
	} = useLocation();

	const [message, setMessage] = useState(null);
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!stripe || !elements) {
			console.error("Stripe ou Elements com Falha tente novamente !");
			return;
		}

		setIsLoading(true);

		const { error, paymentIntent } = await stripe.confirmPayment({
			elements,
			redirect: "if_required",
		});

		if (error) {
			setMessage(error.message);
			toast.error(error.message);
		} else if (paymentIntent && paymentIntent.status === "succeeded") {
			try {
				const products = cartProducts.map((product) => {
					return {
						id: product.id,
						quantity: product.quantity,
						price: product.price,
					};
				});

				const { status } = await api.post(
					"/orders",
					{ products },
					{
						validateStatus: () => true,
					},
				);
				if (status === 200 || status === 201) {
					setTimeout(() => {
						navigate(
							`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`,
						);
					}, 100);

					clearCart();
					toast.success("Pedido Realizado com Sucesso!!");
				} else if (status === 400) {
					toast.error("falha ao realizar seu pedido !!");
				} else {
					throw new Error();
				}
			} catch (error) {
				toast.error("falha no sistema! Tente novamente ");
			}
		} else {
		}

		setIsLoading(false);
	};

	const paymentElementOptions = {
		layout: "accordion",
	};

	return (
		<div className="container">
			<form id="payment-form" onSubmit={handleSubmit}>
				<PaymentElement id="payment-element" options={paymentElementOptions} />
				<button
					disabled={isLoading || !stripe || !elements}
					id="submit"
					className="button"
				>
					<span id="button-text">
						{isLoading ? (
							<div className="spinner" id="spinner" />
						) : (
							"Pagar Agora "
						)}
					</span>
				</button>

				{message && <div id="payment-message">{message}</div>}
			</form>
		</div>
	);
}
