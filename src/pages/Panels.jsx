import Product from "../Product"
import ProductWrapper from "../ProductWrapper"
import { contentp } from "../dummyData"


function Panels(){
    return (
        <ProductWrapper>

            {
                contentp.map((content) => <Product 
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



export default Panels