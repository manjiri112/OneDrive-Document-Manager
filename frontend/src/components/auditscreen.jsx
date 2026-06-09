import { useEffect, useState } from "react";
import axios from "axios";

function AuditScreen() {

    const [logs, setLogs] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/audit")
            .then((response) => {

                setLogs(response.data);

            })
            .catch((error) => {

                console.error(error);

            });

    }, []);

    const filteredLogs = logs.filter((log) =>
        log.actionType
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        log.fileName
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div>

            <input
                type="text"
                placeholder="Search logs..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            <br /><br />

            <table border="1" style={{ margin: "auto" }}>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Action</th>
                        <th>File</th>
                        <th>Status</th>
                        <th>Time</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredLogs.map((log) => (

                        <tr key={log.id}>

                            <td>{log.id}</td>

                            <td>{log.actionType}</td>

                            <td>{log.fileName}</td>

                            <td>{log.status}</td>

                            <td>{log.actionTime}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default AuditScreen;