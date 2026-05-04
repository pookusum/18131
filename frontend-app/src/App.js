import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Button, Typography, Box } from "@mui/material";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrdXN1bXBvb2phMThAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc5NjA1LCJpYXQiOjE3Nzc4Nzg3MDUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIzMDJhYWM1Ni0wNTkyLTRkYWMtOGRiMy01YzRhZGFlZDMxNmQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwb29qYSIsInN1YiI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCJ9LCJlbWFpbCI6Imt1c3VtcG9vamExOEBnbWFpbC5jb20iLCJuYW1lIjoicG9vamEiLCJyb2xsTm8iOiIxODEzMSIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCIsImNsaWVudFNlY3JldCI6IlFhc1BkZVBTVERwZ0tqbnIifQ.HJ78VnadQ9muGtlCtLvWEr-xKsKJ8O8Mf1oOURcp40M";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [viewed, setViewed] = useState([]);

  const fetchData = async () => {
    try {
      console.log("Fetching:", type, page);

      const res = await axios.get("/evaluation-service/notifications", {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        },
        params: {
          limit: 10,
          page: page,
          ...(type && { notification_type: type })
        }
      });

      const priorityMap = {
        Placement: 3,
        Result: 2,
        Event: 1
      };

      const sorted = res.data.notifications.sort((a, b) => {
        let p1 = priorityMap[a.Type];
        let p2 = priorityMap[b.Type];

        if (p1 !== p2) return p2 - p1;
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      });

      setNotifications(sorted);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [type, page]);

  const markAsRead = (id) => {
    setViewed([...viewed, id]);
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ marginBottom: 2 }}>
        Notifications
      </Typography>

      {/* Filters */}
      <Box sx={{ marginBottom: 2 }}>
        <Button onClick={() => setType("")}>ALL</Button>
        <Button onClick={() => setType("Placement")}>PLACEMENT</Button>
        <Button onClick={() => setType("Result")}>RESULT</Button>
        <Button onClick={() => setType("Event")}>EVENT</Button>
      </Box>

      {/* Notifications */}
      {notifications.map((n) => (
        <Box
          key={n.ID}
          onClick={() => markAsRead(n.ID)}
          sx={{
            padding: 2,
            marginBottom: 1,
            border: "1px solid gray",
            backgroundColor: viewed.includes(n.ID) ? "#eee" : "#cce5ff",
            cursor: "pointer"
          }}
        >
          <b>{n.Type}</b> - {n.Message}
          <br />
          <small>{n.Timestamp}</small>
        </Box>
      ))}

      {/* Pagination */}
      <Box sx={{ marginTop: 2 }}>
        <Button onClick={() => page > 1 && setPage(page - 1)}>PREV</Button>
        <Button onClick={() => setPage(page + 1)}>NEXT</Button>
      </Box>
    </Container>
  );
}

export default App;