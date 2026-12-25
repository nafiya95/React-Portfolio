import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function Skills() {
  return (
    <div className='mt-5 mx-5'id='skills'>
      <h3 className='text-black-emphasis text-center m-4'>My Skills</h3>
    <Row>
      <Col className='d-flex justify-content-center flex-column'>
        <span>HTML</span>
          <ProgressBar now={90} label="90%" variant='success'/>
      </Col>
      <Col className='d-flex justify-content-center flex-column'>
        <span>MySql</span>
          <ProgressBar now={90} label="90%" variant='success'/>
      </Col>
      <Col className='d-flex justify-content-center flex-column'>
        <span>Bootstrap</span>
          <ProgressBar now={90} label="90%" variant='success'/>
      </Col>
      <Col className='d-flex justify-content-center flex-column'>
        <span>CSS</span>
          <ProgressBar now={90} label="90%" variant='success'/>
      </Col>
      <Col className='d-flex justify-content-center flex-column'>
        <span>Python Django+React</span>
          <ProgressBar now={90} label="90%" variant='success'/>
      </Col>
    </Row>
    </div>
  )
}

export default Skills