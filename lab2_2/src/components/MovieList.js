import React from "react";
import movies from "../data/movies";
import { Badge, Button, Card, Col, Row, Table } from "react-bootstrap";
import movieImg from "../data/movies.png";
function MovieList() {
  return (
    <div>
      <h2 className="text-center my-3">Movie List</h2>
      <Row>
        {movies.map((m) => (
          <Col md={3}>
            <Card className="mb-3">
              <Card.Img
                src={movieImg}
                alt="movie"
                style={{ width: "100%", height: "300px", objectFit: "cover" }}
              ></Card.Img>
              <Card.Header className="text-center">{m.name}</Card.Header>
              <Card.Body className="text-center">
                <Card.Subtitle>{m.genre}</Card.Subtitle>
                <Card.Subtitle className="mt-1">
                  {m.availableTickets !== 0 ? (
                    <Badge>AVAILABLE</Badge>
                  ) : (
                    <Badge bg="danger">OUT OF STOCK</Badge>
                  )}
                </Card.Subtitle>
                <Card.Subtitle className="mt-1"> {m.price}</Card.Subtitle>
                <Button className="mt-2" disabled={m.availableTickets === 0}>
                  BUY TICKET
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        <h2>My Tickets</h2>
        <Col>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Movie name</th>
                <th>Number of tickets purchased</th>
                <th>Ticket price</th>
                <th>Total price</th>
              </tr>
            </thead>
            <tbody>
                <tr>
                    {}
                </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </div>
  );
}

export default MovieList;
