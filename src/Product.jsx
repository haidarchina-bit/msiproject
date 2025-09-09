import { FaShoppingCart, FaRegBookmark, FaStar, FaFireAlt } from 'react-icons/fa';

function Product(props) {
    return (
        <div key={props.id} className='border border-red-500   rounded-md overflow-hidden bg-green-300'>
            <img src={props.image} alt='product-img' className='mb-2 w-[300px] h-[300px] '></img>
            <div className='flex gap-0.5 mb-3 pl-2'>
                <FaShoppingCart  />
                <FaRegBookmark  />
                <FaFireAlt  />
            </div>
            <div className='space-y-1 pl-2'>
                <h3 className='uppercase font-semibold'>{props.name}</h3>
                <div>
                    <div>{props.price ? `$${props.price}` : "Contact for price"}</div>
                    <div>{props.totalSales} units sold</div>
                </div>
                <div className='displayStack_2'>
                    <div className='productRating flex'>
                        {[...Array(props.rating)].map((index) => (
                            <FaStar id={index + 1} key={index} />
                        ))}
                    </div>
                    <div className='productTime'>
                        {props.timeLeft} days left

                    </div>
                </div>
            </div>
        </div>
    )


}

export default Product