import Product from "../Product"
import ProductWrapper from "../ProductWrapper"
import { contentb } from "../dummyData"


function Lithium() {
    return (

        <ProductWrapper>
            {
                contentb.map((content) => <Product
                    id={content.id}
                    name={content.name}
                    image={content.image}
                    price={content.price}
                    totalSales={content.totalSales}
                    rating={content.rating}
                    timeLeft={content.timeLeft}
                />)
            }
        </ProductWrapper>



    )

}

export default Lithium