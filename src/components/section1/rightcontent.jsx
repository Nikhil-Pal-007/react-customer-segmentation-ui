import Rightcard from "./rightcard"

const Rightcontent = (props) => {
    return (
        <div className="right-child">
            {props.users.map(function(elem,idx){
                return <Rightcard key={idx} id={idx} img = {elem.img} tags = {elem.tags} color = {elem.color}/>
            })}
        </div>
    )
}
export default Rightcontent