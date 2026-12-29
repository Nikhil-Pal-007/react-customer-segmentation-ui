import '../section1/section1.css'
import navbar from './navbar'
import Page1content from './page1content'
function Section1(props) {
    return (
        <div className='test'>
           {navbar()}
           <Page1content users={props.users}/>
        </div>
    )
}
export default Section1