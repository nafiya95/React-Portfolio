import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function Contact() {
  return (
    <div>
      <Row className='m-5 justify-content-center' id='contact'>
        <Col xs={12} md={6} lg={5}>
            <h3 className=' text-success-emphasis text-center'>Connect Me!</h3>
            <FloatingLabel controlId="name" label="Name" className='mt-2'>
        <Form.Control type="text" placeholder="..." />
      </FloatingLabel>
      <FloatingLabel controlId="phone" label="Phone" className='mt-2'>
        <Form.Control type="text" placeholder="..." />
      </FloatingLabel>
      <FloatingLabel controlId="message" label="Message" className='mt-2'>
        <Form.Control as="textarea" placeholder="Leave a message here" style={{ height: '45px',resize:'none' }} />
      </FloatingLabel>

    <div className='d-flex justify-content-center align-items-center mt-3'>
      <button className='btn btn-success px-4'>Connect</button>
    </div>

      </Col>

      <Col className='d-flex  flex-column justify-content-center align-items-center'>
          <h3 className='text-success-emphasis text-center'>Get in touch!</h3>
          <a href="tel:7687876438">76878xxxxx</a>
          <a href="mailto:xyz@gmail.com">xyz@gamil.com</a>
          {/* <h6>76878xxxxx</h6>
          <small>xyz@gmail.com</small> */}
          {/* <a href="" download>download</a> */}
      </Col>



      </Row>
    </div>
  )
}

export default Contact