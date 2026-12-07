import GreekSalad from "../assets/images/greek_salad.jpg";
import Bruchetta from "../assets/images/bruchetta.svg";
import LemonDessert from "../assets/images/lemon_dessert.jpg"

const productList = [
    {
        image: GreekSalad,
        alt: "Greek Salad",
        name: "Greek Salad",
        price: "$12.99",
        desc: "The famous greek salad of crispy lettuce, peppers, olives and our " +
            "Chicago style feta cheese, garnished with crunchy garlic and rosemary " +
            "croutons."
    },
    {
        image: Bruchetta,
        alt: "Bruchetta",
        name: "Bruchetta",
        price: "$5.99",
        desc: "Our Bruschetta is made from grilled bread that has been smeared with " +
            "garlic and seasoned with salt and olive oil."
    },
    {
        image: LemonDessert,
        alt: "Lemon Dessert",
        name: "Lemon Dessert",
        price: "$5.00",
        desc: "This comes straight from grandma’s recipe book, every last ingredient " +
            "has been sourced and is as authentic as can be imagined.",
    }
];

export default productList;