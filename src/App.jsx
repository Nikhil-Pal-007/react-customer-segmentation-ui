import Section1 from "./components/section1/section1"

const App = () => {
  const user = [
      {
        img: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        color: 'red',
        intro: '',
        tags: 'Satisfied'
      },
      {
        img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        color: 'pink',
        intro: '',
        tags: 'Underserved'
      },
      {
        img: 'https://images.unsplash.com/photo-1772442164006-ba1b8e7bfc32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        color: 'cornflowerblue',
        intro: '',
        tags: 'Underbanked'
      },
      {
        img: 'https://images.unsplash.com/photo-1773332598414-44a45e364d85?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        intro: '',
        color: 'orange',
        tags: 'Underrated'
      }
    ]
  return(
    <div>
      <Section1 users={user}/>
    </div>
  )
}
export default App