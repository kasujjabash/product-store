import Banner from './banner';
import ProductTile from './product_tile';

function Main() {
  return (
    <div>
      <Banner />

      <div className="product-list">
        {products.map((product) => (
          <ProductTile key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Main;
