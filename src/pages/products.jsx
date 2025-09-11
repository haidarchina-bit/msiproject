import { useState } from "react"
import { MdOutlineCancel } from 'react-icons/md';
import { Link } from "react-router-dom";
import { AiFillSun } from 'react-icons/ai';
import { AiFillMoon } from 'react-icons/ai';
import { MdArrowBack } from 'react-icons/md';
import { RiArrowGoBackLine } from 'react-icons/ri';



function QueryForm({ state }) {

    const [estimation, setEstimation] = useState({})


    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [roomNb, setRoomNb] = useState(0)
    const [acNbDay, setAcNbDay] = useState(0)
    const [fridgeNbDay, setfridgeNbDay] = useState(0)
    const [heaterNbDay, setHeaterNbDay] = useState(0)
    const [washerNbDay, setWasherNbDay] = useState(0)
    const [tvNbDay, setTVNbDay] = useState(0)
    const [fanNbDay, setFanNbDay] = useState(0)
    const [acNbNight, setAcNbNight] = useState(0)
    const [fridgeNbNight, setfridgeNbNight] = useState(0)
    const [heaterNbNight, setHeaterNbNight] = useState(0)
    const [washerNbNight, setWasherNbNight] = useState(0)
    const [tvNbNight, setTVNbNight] = useState(0)
    const [fanNbNight, setFanNbNight] = useState(0)


    const [visibility, setVisibility] = state

    const powerConsumptionData = {
        ac: 1000,
        heater: 1500,
        fridge: 200,
        washer: 200,
        tv: 100,
        fan: 50,
        litRoom: 25,
    }


    function sumArray(arr) {
        let sum = 0
        arr.forEach((element) => sum += element)
        return sum
    }

    function estimate(nbOfAppliances, consumption, isDay) {
        const appliancesConsumption = nbOfAppliances.map((nb, i) => nb * consumption[i] * (isDay ? 1 : 12))
        appliancesConsumption[3] = isDay ? appliancesConsumption[3] : ((appliancesConsumption[3] / 12) * 2)
        appliancesConsumption[1] = isDay ? appliancesConsumption[1] : ((appliancesConsumption[1] / 12) * 5)
        console.log(appliancesConsumption, sumArray(appliancesConsumption))
        const result = sumArray(appliancesConsumption) * (isDay ? 1 : 1.2) + (isDay ? 0 : 1000)
        console.log("result is", result)
        return result
    }


    function ceilToNearest(value) {
        return Math.ceil(value / 5000) * 5000;
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const userDayData = [acNbDay, heaterNbDay, fridgeNbDay, washerNbDay, tvNbDay, fanNbDay, roomNb]
        const userNightData = [acNbNight, heaterNbNight, fridgeNbNight, washerNbNight, tvNbNight, fanNbNight, roomNb]
        const consumption = Object.values(powerConsumptionData)

        const nightEstimation = estimate(userNightData, consumption, false)
        const dayEstimation = estimate(userDayData, consumption, true)

        const battery = ceilToNearest(nightEstimation)
        const panelsWatt = dayEstimation + (nightEstimation / 5)
        const panels = Math.round(panelsWatt / 600)
        const inverter = ceilToNearest(panelsWatt)

        console.log(battery, panelsWatt, panels, inverter)
        setEstimation({ battery, panelsWatt, panels, inverter })
    }


    if (estimation) {
        <EstimationData data={estimation} />
    }

    return (
        <div className={`${visibility} absolute w-screen h-screen top-0 left-0 bg-[rgba(0,0,0,0.5)] `}>


            <div className={`absolute ${estimation ? "p-0 bg-transparent" : "p-8 bg-white"} w-[500px] h-[500px] overflow-y-scroll rounded-lg shadow-md top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}>



                {
                    estimation ? <EstimationData data={estimation} onBack={() => setEstimation(null)} /> :
                        <div>
                            <div className="flex justify-end sticky top-0">

                                <MdOutlineCancel className="cursor-pointer" onClick={() => setVisibility("hidden")} size={30} />

                            </div>
                            <h2 className="text-2xl font-bold mb-6 text-center text-green-800">SOLAR SYSTEM ANALISYS</h2>
                            <h4 className="text-lg font-bold mb-6 text-center text-gray-800">Please Answer The following Questions Carefully</h4>
                            <h4 className="text-md  mb-6 text-center text-gray-800">Our Team Will Answer You Soon</h4>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-2">Name</label>
                                    <input
                                        placeholder="Enter Your Name"
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={name}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onChange={(e) => setName(e.target.value)}
                                    />

                                </div>

                                <div className="mb-4">
                                    <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
                                    <input
                                        placeholder="Enter Your Email"
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={email}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div className="mb-[50px]">
                                    <label htmlFor="phone" className="block text-gray-700 text-sm font-semibold mb-2">Phone Number</label>
                                    <input
                                        placeholder="Enter Your Phone Number"
                                        type="number" min="0"
                                        id="phone"
                                        name="phone"
                                        value={phone}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-15 mb-30">
                                    <h1 className="bold text-xl text-center mb-7">Power Consumption</h1>
                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active Air Conditioners</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={acNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setAcNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={acNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setAcNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>

                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active Heaters</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={heaterNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setHeaterNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={heaterNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setHeaterNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>

                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active Fridges</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={fridgeNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setfridgeNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={fridgeNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setfridgeNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>

                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active Washing Machines</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={washerNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setWasherNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={washerNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setWasherNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>

                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active TVs</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={tvNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setTVNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={tvNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setTVNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>


                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of active Fans</label>
                                        </div>
                                        <div className="flex justify-around">

                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillSun size={50} color="#F9DF5B" />
                                                    <p className="text-lg">Day</p>
                                                </div>
                                                <input type="number" min="0" value={fanNbDay} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setFanNbDay(e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <AiFillMoon size={50} color="#B4C6DC" />
                                                    <p className="text-lg">Night</p>
                                                </div>
                                                <input type="number" min="0" value={fanNbNight} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setFanNbNight(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>


                                    <div className="">
                                        <div className="bg-green-800 p-3 rounded-md mb-4 text-white text-center">
                                            <label htmlFor="">Number of Rooms</label>
                                        </div>
                                        <div className="flex justify-center">

                                            <div className="space-y-2">
                                                <input type="number" min="0" value={roomNb} className="p-1 w-27 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e) => setRoomNb(e.target.value)} />
                                            </div>

                                        </div>
                                    </div>

                                </div>



                                <button
                                    type="submit"
                                    className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                                >
                                    Submit
                                </button>
                            </form>
                            <div>

                            </div>
                        </div>
                }
            </div>

        </div>

    )
}

function QueryFormButton({ state }) {
    const [visibility, setVisibility] = state
    return (
        <div>
            <div onClick={() => setVisibility("")} className=" w-[100px] absolute z-10 bottom-12 right-5 cursor-pointer">
                <img src={(visibility == "") ? "src/assets/btn1.png" : "src/assets/btn2.png"} className="w-full" alt="" />
                <div class="absolute inset-0 flex items-center justify-center rounded-lg">
                    <p class="text-white text-sm text-center mt-6  text-shadow-lg font-bold">inform your needs</p>
                </div>
            </div>

        </div>
    )
}


function EstimationData({ data, onBack }) {
    const { battery, panelsWatt, panels, inverter } = data
    return (
    <div className="bg-[url(/src/assets/estimated-bg.jpg)] h-screen">
        <RiArrowGoBackLine onClick={onBack} size={30} color="white" className=" sticky top-0"/>
        <div>
            <img className="bg-gradient-to-bl 
from-[#e879f9]
via-[#4ade80]
to-[#be123c] shadow-2xl h-20 w-full" src="/src/assets/msi-logo.png" alt="" />
            <div className="flex size-24 gap-8" >
                <img src="/src/assets/estimated-inv.jpg" alt="" />
                <img src="/src/assets/estimated-batt.jpg" alt="" />
                <img src="/src/assets/estimated-sol.jpg" alt="" />
            </div>
        </div>
    </div>
    )
}


function Products() {
    const formVisibilityState = useState("hidden")
    return (
        <div >
            <div className="flex justify-between space-x-56 py-64 ">
                <Link to="/product/inverters"> <img className=" rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/inverter1.png" alt="" /></Link>
                <Link to="/product/accessories"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/acc1.jpg" alt="" /></Link>
                <Link to="/product/lithium"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/li5.jpg" alt="" /></Link>
                <Link to="/product/panels"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/panel.jpg" alt="" /></Link>

            </div>
            <QueryForm state={formVisibilityState} />
            <QueryFormButton state={formVisibilityState} />
        </div>
    );
};





export default Products