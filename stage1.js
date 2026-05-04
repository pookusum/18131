const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrdXN1bXBvb2phMThAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc3MzIzLCJpYXQiOjE3Nzc4NzY0MjMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI4NjhhNDgzMi0xZDYxLTQ1MTctYWQzMy00YWJjNTEzODcyYzIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwb29qYSIsInN1YiI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCJ9LCJlbWFpbCI6Imt1c3VtcG9vamExOEBnbWFpbC5jb20iLCJuYW1lIjoicG9vamEiLCJyb2xsTm8iOiIxODEzMSIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCIsImNsaWVudFNlY3JldCI6IlFhc1BkZVBTVERwZ0tqbnIifQ.Ds86bJRdXI1C4DG1NVjchr1j3Q2DbdjyRXwTE3bHrs4";

const priorityMap = {
    "placement": 3,
    "result": 2,
    "event": 1
};

async function getTopNotifications() {
    try {
        const res = await axios.get(
            "http://20.207.122.201/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        let notifications = res.data.notifications;

        
        notifications.sort((a, b) => {
            let p1 = priorityMap[a.Type.toLowerCase()];
            let p2 = priorityMap[b.Type.toLowerCase()];

            if (p1 !== p2) {
                return p2 - p1; 
            }

            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });


        let top10 = notifications.slice(0, 10);

        console.log("Top Notifications:\n");
        top10.forEach((n, index) => {
            console.log(`${index + 1}. ${n.Type} - ${n.Message} (${n.Timestamp})`);
        });

    } catch (error) {
        console.log("Error:", error.response?.data || error.message);
    }
}

getTopNotifications();