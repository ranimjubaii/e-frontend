import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();

  const product = books.find((b) => b.id === Number(id));

  if (!product) {
    return <h3 className="container mt-5">Book not found</h3>;
  }

  const related = books.filter(
    (b) =>
      b.category === product.category &&
      b.id !== product.id
  );

  return (
    <div className="container my-5">

      <div className="row">

        <div className="col-md-5">
          <img
            src={product.image}
            className="img-fluid rounded shadow"
            alt={product.title}
          />
        </div>

        <div className="col-md-7">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.author}</p>

          <h4 className="text-success">${product.price}</h4>

          <p>⭐ {product.rating}</p>

          <p>{product.description}</p>

          <button className="btn btn-dark me-2">
            Add to Cart
          </button>

          <button className="btn btn-outline-danger">
            Wishlist
          </button>
        </div>

      </div>

      <h3 className="mt-5">Related Books</h3>

      <div className="row">
        {related.map((book) => (
          <div key={book.id} className="col-md-3 mb-3">
            <ProductCard product={book} />
          </div>
        ))}
      </div>

    </div>
  );
}