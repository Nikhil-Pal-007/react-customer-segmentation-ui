import leftcontent from "./leftcontent"
import Rightcontent from "./rightcontent"
const Page1content = (props) => {
    return (
        <div className="parent">
            {leftcontent()}
            <Rightcontent users={props.users}/>
        </div>
    )
}
export default Page1content