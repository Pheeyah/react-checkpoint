import Name from "./Name.jsx"
import Price from './Price.jsx'
import Description from "./Description.jsx"
import Image from "./Image.jsx"
import { Card } from "react-bootstrap"
import iphone12 from './assets/iphone_12.jpeg'
import './App.css'

function App() {
  const firstName = "Rofiat"
  return (
    <div className="app-container">

      
      {firstName ? (
        <>
          <h2>Hello, {firstName}!</h2>
          <img
            src={iphone12}
            alt="greeting"
            className="greeting-img"
          />
        </>
      ) : (
        <h2>Hello, there!</h2>
      )}

      <Card className="product-card">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>
    </div>
  );
}

export default App;
