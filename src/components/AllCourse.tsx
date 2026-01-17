import React, { useState, useEffect } from 'react';
import Course from './Course';

import base_url from '../api/bootapi';
import axios from "axios";
import { toast } from 'react-toastify';

const AllCourse=() => {
     //yeh tab jo dikh rha MS Edge pe uske andar uski naming change kar rha load hote hi
     //HOOK
    useEffect(() =>{document.title = "All Course || LearnWithMishal";
         getAllCoursesFromServer();
    }, []);


    // calling loading course function
    // useEffect(() =>{
    //     getAllCoursesFromServer();
    // }, []);


    //function to call server
    const getAllCoursesFromServer =() =>{
        axios.get(`${base_url}/courses`)
        .then((response) => {
            //success
            console.log(response.data);
            toast.success("courses has been loaded");
             setCourses(response.data);
        })
        .catch((error) => {
            //this is for error
            console.error("Error fetching courses:", error);
            toast.error(" loading failed");
        });
    };
    interface CourseType {
        id: string ;
        title: string;
        description: string;
        url: string;
    }


    const [courses, setCourses] = useState<CourseType[]>([
        // {id: "1", title: "Java Course", description:"This is an advanced java Course", url:"http://localhost//8080"},
        // {id: "2", title: "React Course", description:"This is an advanced react Course", url:"http://localhost//8081"},
        // {id: "3", title: "SpringBoot Course", description:"This is an advanced springbboot Course", url:"http://localhost//8082"},
        // {id: "4", title: "Test-Automation Course", description:"This is an advanced Automation Course", url:"http://localhost//8083"}
    ]);


  return (

        <div>
            <h1> All Courses</h1>
            <p>List of courses are as follows</p>

            {
                courses.length>0
                ? courses.map((item)=> <Course key={item.id} Course ={item} />
                ): "No courses"
            }
        </div>

  );
};


export default AllCourse;