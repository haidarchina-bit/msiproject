import { useRef, useEffect, useState } from "react"


function SlideMenu({ images }) {


    const imagePaths = images.map((image) => `src/assets/${image}`)

    const [index, setIndex] = useState(0)
    const [refresh, setRefresh] = useState(false)
    const [previousIndex, setPreviousIndex] = useState(-1)
    const [offset, setOffset] = useState(0)
    const mmR = useRef()

    useEffect(
        () => {

            if (index == imagePaths.length + 1) {
                setIndex(0)
                setRefresh(true)
                return
            }
            if (index < 0) {
                setIndex(imagePaths.length - 1)
                setRefresh(true)
                return
            }

            const scrollMenu = mmR.current
            const { children } = scrollMenu
            const targetChild = children[index]



            scrollMenu.scrollTo({ left: targetChild.offsetLeft, behavior: refresh ? "auto" : "smooth" });
            setRefresh(false)


        }, [index, refresh]

    )







    return (
        <div className="flex gap-2 bg-green-600 w-fit">
            <button onClick={() => setIndex(index - 1)} className="bg-red-500 p-3 text-white">{"<"}</button>
            <div ref={mmR} className="w-[350px] overflow-x-hidden whitespace-nowrap">
                {
                    imagePaths.map(
                        (path, index) => (
                            <span key={index} className="w-[100px] inline-block bg-amber-300 mr-[10px]  border border-blue-500">
                                <img src={path} alt={path} className="w-full" />
                                <p>{index}</p>
                            </span>
                        )
                    )
                }
                {
                    imagePaths.map(
                        (path, index) => (
                            <span key={index + imagePaths.length} className="w-[100px] inline-block bg-amber-300 mr-[10px] border border-blue-500">
                                <img src={path} alt={path} className="w-full" />
                                <p>{index + imagePaths.length}</p>
                            </span>
                        )
                    )
                }
            </div>
            <button onClick={() => setIndex(index + 1)} className="bg-red-500 p-3 text-white">{">"}</button>
        </div>
    )
}

export default SlideMenu