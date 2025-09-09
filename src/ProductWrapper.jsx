export default function ProductWrapper({children}){
    return (
        <div className='justify-evenly gap-6 flex flex-wrap w-[1000px]'>
            {children}
        </div>
    )
}