import React, { useEffect, useState } from "react";
import movies from "../data/movies";
import { Badge, Button, Card, Col, Row, Table } from "react-bootstrap";

function MovieList() {
  const [movieList, setMovieList] = useState(movies);

  const [myTickets, setMyTickets] = useState(() => {
    const savedTickets = localStorage.getItem("myTickets");
    return savedTickets ? JSON.parse(savedTickets) : [];
  });

  useEffect(() => {
    localStorage.setItem("myTickets", JSON.stringify(myTickets));
  }, [myTickets]);

  const handleBuyTicket = (movie) => {
    const updatedMovies = movieList.map((m) =>
      m.id === movie.id
        ? { ...m, availableTickets: m.availableTickets - 1 }
        : m
    );
    setMovieList(updatedMovies);

    const existingTicket = myTickets.find((ticket) => ticket.id === movie.id);
    if (existingTicket) {
      const updatedTickets = myTickets.map((ticket) =>
        ticket.id === movie.id
          ? { ...ticket, quantity: ticket.quantity + 1 }
          : ticket
      );
      setMyTickets(updatedTickets);
    } else {
      setMyTickets([...myTickets, { ...movie, quantity: 1 }]);
    }
  };

  return (
    <div>
      <h2 className="text-center my-3">Movie List</h2>
      <Row>
        {movieList.map((m) => (
          <Col md={3} key={m.id}>
            <Card className="mb-3">
              <Card.Img
                src={m.image}
                alt={m.name}
                style={{ width: "100%", height: "300px", objectFit: "cover" }}
              />
              <Card.Header className="text-center">{m.name}</Card.Header>
              <Card.Body className="text-center">
                <Card.Subtitle>{m.genre}</Card.Subtitle>
                <Card.Subtitle className="mt-1">
                  {m.availableTickets !== 0 ? (
                    <Badge>AVAILABLE ({m.availableTickets})</Badge>
                  ) : (
                    <Badge bg="danger">OUT OF STOCK</Badge>
                  )}
                </Card.Subtitle>
                <Card.Subtitle className="mt-1">${m.price}</Card.Subtitle>
                <Button
                  className="mt-2"
                  disabled={m.availableTickets === 0}
                  onClick={() => handleBuyTicket(m)}
                >
                  BUY TICKET
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mx-3 mb-5">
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
              {myTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.name}</td>
                  <td>{ticket.quantity}</td>
                  <td>${ticket.price.toFixed(2)}</td>
                  <td>${(ticket.price * ticket.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </div>
  );
}

export default MovieList;