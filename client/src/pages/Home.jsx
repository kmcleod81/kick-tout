import React, { useContext } from "react";
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from "../AuthContext";
import "../App.css";
import { toast } from 'react-toastify';
import { Button, Container, Row, Col, Figure } from "react-bootstrap";
import ImgCarousel from '../components/Home/ImgCarousel';

import LoginForm from '../components/Home/LoginForm';
// import AbsoluteWrapper from '../components/Animation/AbsoluteWrapper';

function Home() {
  const { isAuth } = useContext(AuthContext);

  // const [secret, setSecret] = useState("");

  // this function is duplicated in the Members page component
  // consider refactor 
  // const getSecret = async () => {
  //   const secretResponse = await Axios.get("/api/secrets");
  //   console.log(secretResponse.data);
  //   setSecret(secretResponse.data);
  // };

  return (
    
    isAuth ? <Navigate to='/feed' replace />
      :
      <Container className="signup">
        <Row>
          <Col md={{ span: 8, offset: 2 }}>
            <Figure>
              <Figure.Image
                className="logo"
                height={180}
                alt="logo"
                src="../assets/images/kick-tout.gif"
              />
            </Figure>
            <Figure.Caption className="tout">
              tout - attempt to sell something, typically by pestering people in an aggressive or bold manner.
              </Figure.Caption>
            <div className="text-center my-4">
              <Button as={Link} to="/feed" variant="dark" size="lg" className="text-white">
                Browse Shoes
              </Button>
            </div>
            <ImgCarousel />
          </Col>
        </Row>
        <Row>
          <Container className="signup">
            <Row>
              <Col md={{ span: 8, offset: 2 }}>
                <LoginForm />
              </Col>
            </Row>
          </Container>
        </Row>
      </Container>
  );
}

export default Home;



