import React from 'react';
import { Link } from 'react-router';
import { ListGroup, ListGroupItem } from 'reactstrap';


const Menus=() => {
  return (

      <ListGroup>
        <Link className="list-group-item list-group-item-action" to='/'>
            Home
        </Link>
        <Link className="list-group-item list-group-item-action" to='/add-course'>
            Add Courses
        </Link>
        <Link className="list-group-item list-group-item-action" to='/view-courses'>
            View Courses
        </Link>
        <Link className="list-group-item list-group-item-action" to='#!'>
            About
        </Link>
        <Link className="list-group-item list-group-item-action" to='#!'>
            Contact
        </Link>
      </ListGroup>



  );
};


export default Menus;