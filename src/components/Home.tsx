import React, { useEffect } from 'react';
import { Card, CardBody, Container, Button } from 'reactstrap';



const Home=() => {

    useEffect(() =>{document.title = "Home || LearnWithMishal";

        }, []);
        //yeh tab jo dikh rha uski naming change kar rha load hote hi
  return (

        <Card className="text-center">
            <CardBody className="text-center">
                <h1 >Learning with Mishal</h1>
                <p>
                    This is developed by Mishal for learning Dev Project purpose, it's Backend is on SpringBoot and Frontend on React
                </p>
                <Container>
                    <Button color="primary" outline>Start learning</Button>
                </Container>
            </CardBody>
        </Card>

  );
};


export default Home;