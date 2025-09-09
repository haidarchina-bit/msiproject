import Marquee from "react-fast-marquee"
import { Link } from "react-router-dom"



function MarqueeImage({ title, img, link }) {
    return (
        <Link to={link}>
            <div className="relative w-[200px] h-[160px] mr-3 cursor-pointer">
                <img src={img} alt="" className="w-full h-full" />
                <div className="absolute left-0 top-0 w-full h-full bg-[rgba(0,0,0,0.5)] flex justify-center items-center opacity-0 hover:opacity-100">
                    <p className="text-yellow-300 drop-shadow-[0_2.2px_2.2px_rgba(0,0,0,0.8)] font-extrabold text-2xl">{title}</p>
                </div>
            </div>
        </Link>
    )
}

function Home() {

   

    return (
        <div className="bg-green-600 border-double border-orange-900 border-4  rounded-lg  w-[500px] mt-[280px]">
            
            <Marquee speed={50} gradient={false} pauseOnHover={true}>

                <MarqueeImage title="Inverters" img="/src/assets/inverter.jpg" link="/product/inverters" />
                <MarqueeImage title="Accessories" img="/src/assets/accessories.jpg" link="/product/accessories" />
                <MarqueeImage title="Lithium" img="/src/assets/lithium.jpg" link="/product/lithium" />
                <MarqueeImage title="Panels" img="/src/assets/panel.jpg" link="/product/panels" />
            </Marquee>
        </div>
    )
}

export default Home