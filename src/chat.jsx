import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  ListGroup,
  Form,
  Button,
  InputGroup,
  Image,
} from "react-bootstrap";
import { BsCircleFill } from "react-icons/bs";

const ChatApp = () => {
  const [messages, setMessages] = useState([
    { sender: "John Doe", text: "Hey, how are you?", time: "10:32 AM" },
    { sender: "Sarah", text: "I’m great! How about you?", time: "10:33 AM" },
    { sender: "John Doe", text: "Doing well, just working on a project.", time: "10:35 AM" },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages([...messages, { sender: "You", text: newMessage, time }]);
    setNewMessage("");
  };

  const members = [
    {
      name: "John Doe",
      message: "Hello, are you there?",
      time: "Just now",
      status: "online",
      img: "https://i.pravatar.cc/40?img=1",
    },
    {
      name: "Jane Doe",
      message: "Lorem ipsum dolor sit amet.",
      time: "5 mins ago",
      status: "offline",
      img: "https://i.pravatar.cc/40?img=2",
    },
    {
      name: "Kate",
      message: "See you tomorrow!",
      time: "Yesterday",
      status: "offline",
      img: "https://i.pravatar.cc/40?img=3",
    },
  ];

  return (
    <Container fluid className="p-4 bg-light" style={{ height: "100vh" }}>
      <Row className="h-100 rounded-4 shadow-sm overflow-hidden">
        {/* Sidebar */}
        <Col
          md={3}
          className="bg-white border-end p-0 d-flex flex-column"
          style={{ maxHeight: "100%" }}
        >
          <div className="p-3 border-bottom bg-white sticky-top">
            <h5 className="fw-bold mb-0">Chats</h5>
          </div>

          <ListGroup variant="flush" className="flex-grow-1 overflow-auto">
            {members.map((member, index) => (
              <ListGroup.Item
                key={index}
                className="border-0 border-bottom px-3 py-3 d-flex align-items-center justify-content-between chat-item"
                style={{ cursor: "pointer", transition: "0.3s" }}
              >
                <div className="d-flex align-items-center">
                  <Image
                    src={member.img}
                    roundedCircle
                    width={45}
                    height={45}
                    className="me-3 border"
                  />
                  <div>
                    <div className="fw-semibold">{member.name}</div>
                    <small className="text-muted">{member.message}</small>
                  </div>
                </div>
                <div className="text-end">
                  <small className="text-muted d-block mb-1">{member.time}</small>
                  <BsCircleFill
                    color={member.status === "online" ? "#22c55e" : "#9ca3af"}
                    size={10}
                  />
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        {/* Chat Section */}
        <Col md={9} className="bg-white d-flex flex-column p-0">
          {/* Header */}
          <div className="border-bottom px-4 py-3 d-flex align-items-center bg-white sticky-top">
            <Image
              src="https://i.pravatar.cc/45?img=1"
              roundedCircle
              width={45}
              height={45}
              className="me-3 border"
            />
            <div>
              <h6 className="fw-bold mb-0">John Doe</h6>
              <small className="text-success">Online</small>
            </div>
          </div>

          {/* Chat Body */}
          <div
            className="flex-grow-1 px-4 py-4 overflow-auto"
            style={{
              backgroundColor: "#f3f4f6",
              backgroundImage:
                "linear-gradient(135deg, rgba(255,255,255,0.2) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,0.2) 25%, transparent 25%), linear-gradient(45deg, rgba(255,255,255,0.2) 25%, transparent 25%), linear-gradient(315deg, rgba(255,255,255,0.2) 25%, #f3f4f6 25%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "10px 0, 10px 0, 0 0, 0 0",
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`d-flex mb-3 ${
                  msg.sender === "You" ? "justify-content-end" : "justify-content-start"
                }`}
              >
                {msg.sender !== "You" && (
                  <Image
                    src="https://i.pravatar.cc/40?img=1"
                    roundedCircle
                    width={40}
                    height={40}
                    className="me-2 border"
                  />
                )}
                <div
                  className={`p-3 rounded-4 shadow-sm ${
                    msg.sender === "You"
                      ? "bg-success text-white"
                      : "bg-white border"
                  }`}
                  style={{ maxWidth: "70%" }}
                >
                  <div className="fw-semibold h6 mb-1">{msg.sender}</div>
                  <div className="lh-sm small">{msg.text}</div>
                  <div
                    className={`small mt-1 text-end ${
                      msg.sender === "You" ? "text-light" : "text-muted"
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div className="border-top px-4 py-3 bg-white">
            <InputGroup>
              <Form.Control
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="rounded-pill px-3 shadow-sm border"
              />
              <Button
                variant="success"
                className="rounded-pill px-4 ms-2 shadow-sm"
                onClick={handleSend}
              >
                Send
              </Button>
            </InputGroup>
          </div>
        </Col>
      </Row>

     
    </Container>
  );
};

export default ChatApp;
