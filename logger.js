const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrdXN1bXBvb2phMThAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc0NTI0LCJpYXQiOjE3Nzc4NzM2MjQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyZTI3YjJlMC01YjY4LTQzNjgtYWNkNC01ODVkOTJiYzczNjQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwb29qYSIsInN1YiI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCJ9LCJlbWFpbCI6Imt1c3VtcG9vamExOEBnbWFpbC5jb20iLCJuYW1lIjoicG9vamEiLCJyb2xsTm8iOiIxODEzMSIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6IjcxYTE1ZmVlLTUyOTktNDkxOS1iNjQ4LTVlNmZjY2M1ODliNCIsImNsaWVudFNlY3JldCI6IlFhc1BkZVBTVERwZ0tqbnIifQ.y1mI86I7vnI5yGVuEk2muVCO1m195vuQhxlDpRAd4z8";

async function Log(stack, level, pkg, message) {
    try {
        const res = await fetch(
            "http://20.207.122.201/evaluation-service/logs",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${TOKEN}`
                },
                body: JSON.stringify({
                    stack: stack,
                    level: level,
                    package: pkg,
                    message: message
                })
            }
        );

        const data = await res.json();
        console.log("Log success:", data);

    } catch (err) {
        console.log("Log error:", err.message);
    }
}

export default Log;