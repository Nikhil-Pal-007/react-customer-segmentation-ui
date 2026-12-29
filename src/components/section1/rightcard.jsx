function Rightcard(props){
    return(
        <div className="card">
            <img src={props.img} alt="working-professional" />

            <div className="number">
                <h3>{props.id+1}</h3>
            </div>

            <div className="content">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Quaerat recusandae a voluptas enim ea velit?
                </p>

                <div className="buttons">
                    <button style={{backgroundColor:props.color}}>{props.tags}</button>
                    <button style={{backgroundColor:props.color}}>
                        <i className="ri-arrow-right-up-line"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}
export default Rightcard