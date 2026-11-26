import MenuBar from '../Components/MenuBar'
import LeftAside from '../Components/LeftAside'
import MainContent from '../Components/MainContent'
import RightAside from '../Components/RightAside'
import Footer from '../Components/Footer'

export default function Home() {
  return (
    <div className="app">
      <MenuBar /> 
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae labore asperiores odio dolores culpa, commodi officiis unde! Provident, magnam? Rerum voluptates repellat maxime fugit dolorum qui blanditiis laudantium beatae eligendi?
      <div className="layout">
        <LeftAside />
        <MainContent />
        <RightAside />
      </div>
      <Footer />
    </div>
  )
}