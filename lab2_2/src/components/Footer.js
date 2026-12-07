import React from 'react'
import { Col, Row } from 'react-bootstrap'

function Footer() {
  return (
    <Row className="d-flex justify-content-center bg-dark text-white m-auto p-3">
        <Col md={6}>
        <div>Student Name: Phạm Nam Phương</div>
        <div>StudentId: HE181594</div>
        <div>Class: BL5_FER202</div>
        <div>Email: phuongpnhe181594@fpt.edu.vn</div>
        </Col>
        <Col md={6}>
        <div>CINEMA TICKET - PHẠM NAM PHƯƠNG CINEMA</div>
        <div>Contact Information</div>
        <div>Copyright Information</div>
        </Col>
    </Row>
  )
}

export default Footer