import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import  profile from '../assets/profile.png';
import About from './About';

function Home() {
  return (
    <>
        <Container className='mt-5' id='home'>
      <Row className='mt-5'>
        <Col className='d-flex flex-column justify-content-center align-items-center'>
            <h6>Hello, I'm</h6>
            <h1 className='text-black fw-semibold'>NAFIYA P P</h1>
            <h3 className='text-success fw-bolder fs-1 text-center'>Python Fullstack Devoloper</h3>
          <About/>
          <button className='btn btn-outline-dark'>
            <i class="fa-solid fa-phone-volume me-2"></i>Contact me</button>
        </Col>
      <Col className='d-flex flex-column justify-content-center align-items-center'>
          <img id='profile' src={profile} alt="" className='border rounded-circle' width={"300px"} height={"300px"}/>
      </Col>
      </Row>
    </Container>
    </>
  )
}

export default Home