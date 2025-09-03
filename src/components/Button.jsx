function Button({title,deleteFunctionHo, color}){
    return(
        <>
        <div>
            <button onClick={deleteFunctionHo} className={color}>{title}</button>
        </div>
        </>
    )
}
export default Button