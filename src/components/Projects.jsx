import React from 'react'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Projects() {

  const myProject=[
    // {title:"",description:"",image:""},                       more projects can add like this
    {title:"HomeHero",description: 
"HomeHero is a Flutter-based mobile application designed to connect users with nearby local workers for essential home services such as plumbing,electrical repairs,carpentry,andcleaning.The system simplifies the process of requesting, assigning, and tracking services through a user-friendly interface that supports both Android and iOS platforms.Users can register,browse available services,send job requests,and monitor progress,while registered workers can manage incoming requests,update job status and build their reputation through ratings and reviews.The application also supports real-time notifications,geo-location-based matching and secure login mechanisms By promoting digital access to skilled labor and improving service efficiency, HomeHero empowers local workers and enhances convenience for users,making it a valuable tool for communities seeking trusted and timely home assistance",
image:"public/projects/workersimage.png"}
  ]

  return (
    <div id='projects'>
      <h3 className='text-black text-center mt-5'>Academic Projects</h3>

    <Row className='m-5'>

    {
      myProject.map((project)=>(
         <Col className='mb-3'>
          <Card style={{ width: '50%' }}>
      <Card.Img variant="top" src={project.image} />
      <Card.Body>
        <Card.Title>{project.title}</Card.Title>
        <Card.Text>
          {project.description}
        </Card.Text>
        <Button variant="success">Go somewhere</Button>
      </Card.Body>
    </Card>
      </Col>
      ))
    }

    </Row>
    </div>
  )
}

export default Projects