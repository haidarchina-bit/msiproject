import Product from "../Product"
import { contents } from "../dummyData"
import ProductWrapper from "../ProductWrapper"

function Inverter() {
    return (

        <ProductWrapper >
            {
                contents.map((content) => <Product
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

export default Inverter