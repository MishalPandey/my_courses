import React from 'react';
import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import { Button, Container, Row, Col } from 'reactstrap';
import { ToastContainer, toast } from 'react-toastify';
import Home from './components/Home';
import Course from './components/Course';
import AllCourse from './components/AllCourse';
import AddCourse from './components/AddCourse';
import Menus from './components/Menus';
import{BrowserRouter as Router, Route, Routes } from "react-router-dom";


function App() {

  const btnHandle = () => {
    toast.success('done',
    {position: "top-right"});
  };

  return (
    <div>
      <Router>
        <ToastContainer />
        <Container>
            <Header name="Mishal" />
            <Row>
              <Col md={4}>
                <Menus/>
              </Col>
              <Col md={8}>
                <Routes>

                  <Route path="/" Component={Home}  />
                  <Route path="/add-course" Component={AddCourse}  />
                  <Route path="/view-courses" Component={AllCourse} />
                  {/* <Route path="/" Component={Home} exact /> */}
                </Routes>
              </Col>
            </Row>
        </Container>
      </Router>
    </div>

  );
}

export default App;
