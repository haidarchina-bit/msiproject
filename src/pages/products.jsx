import { useState } from "react"
import { MdOutlineCancel } from 'react-icons/md';
import { Link } from "react-router-dom";



function QueryForm({state}) {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [fridgeNb, setFridgeNb] = useState(0)
    const [acNb, setacNb] = useState(0)
    const [heaterNb, setheaterNb] = useState(0)
    const [washNb, setwashNb] = useState(0)
    const [roomNb, setroomNb] = useState(0)
    const [nightP, setnightP] = useState("")

    const [visibility, setVisibility] = state

     



    const handleSubmit = (e) => {
        e.preventDefault()
        console.log({ name, email, message })
    }

    return (
        <div className={`${visibility} absolute w-screen h-screen top-0 left-0 bg-[rgba(0,0,0,0.5)] `}>
          

            <div className=" absolute p-8 w-[500px] h-[500px] overflow-y-scroll   bg-white rounded-lg shadow-md top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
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
                    <div className="mb-4">
                        <label htmlFor="phone" className="block text-gray-700 text-sm font-semibold mb-2">Phone Number</label>
                        <input
                            placeholder="Enter Your Phone Number"
                            type="number"
                            id="phone"
                            name="phone"
                            value={phone}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="acNB" className="block text-gray-700 text-sm font-semibold mb-2">Number Of AirCondtioners In Your Home</label>
                        <input
                            type="number"
                            id="acNB"
                            name="acNB"
                            value={acNb}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setacNb(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="heaterNB" className="block text-gray-700 text-sm font-semibold mb-2">Number Of Heaters In Your Home</label>
                        <input
                            type="number"
                            id="heaterNB"
                            name="heaterNB"
                            value={heaterNb}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setheaterNb(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="fridgeNB" className="block text-gray-700 text-sm font-semibold mb-2">Number Of Fridges In Your Home</label>
                        <input
                            type="number"
                            id="fridgeNB"
                            name="fridgeNB"
                            value={fridgeNb}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setFridgeNb(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="washNB" className="block text-gray-700 text-sm font-semibold mb-2">Number Of Washers In Your Home</label>
                        <input
                            type="number"
                            id="washNB"
                            name="washNB"
                            value={washNb}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setwashNb(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="roomNB" className="block text-gray-700 text-sm font-semibold mb-2">Number Of Rooms In Your Home</label>
                        <input
                            type="number"
                            id="roomNB"
                            name="roomNB"
                            value={roomNb}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setroomNb(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="nightP" className="block text-gray-700 text-sm font-semibold mb-2">Which Devices You Want To On At Night</label>
                        <input
                            placeholder="TV, Fans, Fridge,......."
                            type="text"
                            id="nightP"
                            name="nightP"
                            value={nightP}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setnightP(e.target.value)}
                        />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-gray-700 text-sm font-semibold mb-2">Message</label>
                        <textarea
                            placeholder="Enter Additional Notes"
                            id="message"
                            name="message"
                            rows="4"
                            value={message}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>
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

        </div>

    )
}

function QueryFormButton({state}) {
    const [visibility, setVisibility] = state
    return (
        <div>
            <div className="flex justify-between space-x-56 py-64 ">
           <Link to="/product/inverters"> <img className=" rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/inverter1.png" alt="" /></Link>
            <Link to="/product/accessories"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/acc1.jpg" alt="" /></Link>
            <Link to="/product/lithium"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/li5.jpg" alt="" /></Link>
            <Link to="/product/panels"><img className="rounded-full border-4 h-40 w-40 border-green-600 hover:border-yellow-300 hover:scale-110 hover:border-8 " src="./src/assets/panel.jpg" alt="" /></Link>
            
            </div>
        <div onClick={()=>setVisibility("")} className=" w-[100px] absolute z-10 bottom-12 right-5 cursor-pointer">
            <img src={(visibility == "") ? "src/assets/btn1.png" : "src/assets/btn2.png"} className="w-full" alt="" />
             <div class="absolute inset-0 flex items-center justify-center rounded-lg">
    <p class="text-white text-sm text-center mt-6  text-shadow-lg font-bold">inform your needs</p>
  </div>
  </div>

        </div>
    )
}


function Products() {
    const formVisibilityState = useState("hidden")
    return (
        <div>
            <QueryForm state={formVisibilityState} />
            <QueryFormButton state={formVisibilityState} />
        </div>
    );
};





export default Products