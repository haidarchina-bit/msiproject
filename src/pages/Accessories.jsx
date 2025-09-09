import Product from "../Product"
import ProductWrapper from "../ProductWrapper"
import { contenta } from "../dummyData"


function Accessories(){
 return (
        <ProductWrapper>

            {
                contenta.map((content) => <Product 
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

export default Accessories