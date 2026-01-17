import React from 'react';
import { Card, CardBody, CardTitle, CardSubtitle, CardText, CardFooter, Container, Button } from 'reactstrap';

import axios from 'axios';
import base_url from '../api/bootapi';
import { toast } from 'react-toastify';



type CourseType = {
    id: string;
    title: string;
    description: string;
    url: string;
};

interface CourseProps {
    Course: CourseType;

}

const Course = ({ Course }: CourseProps) => {

    const deleteCourse = (id: string) => {
        // Call the API to delete the course
        axios.delete(`${base_url}/courses/${id}`)
            .then((response) => {
                console.log("Course deleted:", response.data);
                toast.success("Course deleted successfully");
            })
            .catch((error) => {
                console.error("Error deleting course:", error);
                toast.error("Failed to delete course");
            });
    };

  return (
    <div>
        <Card className="text-center">
            <CardBody className="text-center" >
                <CardSubtitle className="fw-bold">{Course.title}</CardSubtitle>
                <CardText>{Course.description}</CardText>
                <CardText><a href={Course.url} target="_blank" rel="noopener noreferrer">
                        {Course.url}
                    </a></CardText>

                <Container className="text-center">
                    <Button color="danger"
                    onClick={() => {
                        deleteCourse(Course.id);
                    }}  outline>Delete</Button>
                    <Button color="warning ms-3" outline>Update</Button>
                </Container >
            </CardBody>
        </Card>
    </div>
  );
};


export default Course;