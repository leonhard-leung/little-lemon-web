import "../../styles/Specials.css"
import Button from "../Button";
import ProductCard from "../Card/ProductCard";
import productList from "../../data/productList";

const Specials = () => {
    return (
        <section id="specials" className="grid">
            <h2>THIS WEEKS SPECIALS!</h2>
            <Button>Online Menu</Button>
            <div className="product-container">
                {
                    productList.map((product, index) => (
                        <ProductCard
                            id={index}
                            image={product.image}
                            alt={product.alt}
                            name={product.name}
                            price={product.price}
                            desc={product.desc}
                        />
                    ))
                }
            </div>
        </section>
    );
}

export default Specials;