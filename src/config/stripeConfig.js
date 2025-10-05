import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
	"pk_test_51RyKlvQjrg62F6uGRqbcTofwa5hlregWlt5atcpm1uW4hWi3oyv3BW9uXsEYyOf6Qn4vIsA8CkVzVgygxBqNJcgf003IPaQG72",
);

export default stripePromise;
