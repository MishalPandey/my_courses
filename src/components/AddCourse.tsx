import React, { Fragment, useEffect, useState } from 'react';
import { Button, Container, Form, FormGroup, Input } from 'reactstrap';
import axios from 'axios';
import base_url from '../api/bootapi';
import { toast } from 'react-toastify';

const AddCourses=() => {

    useEffect(() =>{document.title = "Add Course || LearnWithMishal";

            }, []);



    const [course, setCourse] = useState({});
    //form handler function
    const handleForm = (e: React.FormEvent<HTMLFormElement>) => {
        console.log(course);
        postDatatoServer(course);
        e.preventDefault();

    };


    //creating function to post data on server
    const postDatatoServer = (data: any) =>{
        axios.post(`${base_url}/courses`, data)
                .then((response) => {
                    //success
                     console.log(response.data);
                    toast.success("course has been Added");

                })
                .catch((error) => {
                    //this is for error
                     console.error("Error fetching courses:", error);
                    toast.error(" Adding failed");
                });
    }

  return (
    <Fragment>
        <h1 className='text-left'>Fill course details</h1>
        <Form onSubmit= {handleForm}>
            <FormGroup>
                <label htmlFor="userId">Course Id</label>
                <Input
                    type ='text'
                    placeholder='Enter here'
                    name ='userId'
                    id='userId'
                    onChange={(e) =>{
                        setCourse({...course, id: e.target.value})
                    }}
                />
            </FormGroup>
            <FormGroup>
                <label htmlFor="title">Course Title</label>
                <Input
                    type ='text'
                    placeholder='Enter title here'
                    name ='userId'
                    id='userId'
                    onChange={(e) =>{
                        setCourse({...course, title: e.target.value})
                    }}
                />
            </FormGroup>
            <FormGroup>
                <label htmlFor="description">Course Description</label>
                <Input
                    type ='textarea'
                    placeholder='Enter description here'
                    name ='userId'
                    id='userId'
                    onChange={(e) =>{
                        setCourse({...course, description: e.target.value})
                    }}
                    style={{height: 100}}
                />
            </FormGroup>
            <FormGroup>
                <label htmlFor="url">Course Url</label>
                <Input
                    type ='text'
                    placeholder='Enter url link here'
                    name ='userId'
                    id='userId'
                    onChange={(e) =>{
                        setCourse({...course, url: e.target.value})
                    }}
                />
            </FormGroup>
            <Container className="text-center">
                    <Button type="submit" color="success" outline>Add Course</Button>

                    <Button color="warning ms-3" onClick={(e)=>{
                        setCourse({});
                    }}outline>Clear Course</Button>
            </Container>
        </Form>
    </Fragment>

  );
};


export default AddCourses;