import { useEffect, useState } from "react";
import axios from "axios";
import FolderTree from "./FolderTree";

function FileList() {

    const [files, setFiles] = useState([]);

    const loadFiles = () => {

        axios
            .get("http://localhost:8080/api/files")
            .then((response) => {
                setFiles(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    useEffect(() => {
        loadFiles();
    }, []);

    const deleteFile = async (id) => {

        if (!window.confirm("Delete this file?")) {
            return;
        }

        try {

            await axios.delete(
                `http://localhost:8080/api/delete/${id}`
            );

            loadFiles();

        } catch (error) {
            console.error(error);
        }
    };

    const renameFile = async (id, currentName) => {

        const newName = prompt(
            "Enter new file name",
            currentName
        );

        if (!newName || newName === currentName) {
            return;
        }

        try {

            const response = await axios.put(
                `http://localhost:8080/api/rename/${id}`,
                {
                    newName: newName
                }
            );

            alert(response.data);

            loadFiles();

        } catch (error) {

            console.error(error);

            alert("Rename Failed");
        }
    };

    const updateTags = async (id, currentTags) => {

        const tags = prompt(
            "Enter tags (comma separated)",
            currentTags || ""
        );

        if (tags === null) {
            return;
        }

        try {

            const response = await axios.put(
                `http://localhost:8080/api/tags/${id}`,
                {
                    tags: tags
                }
            );

            alert(response.data);

            loadFiles();

        } catch (error) {

            console.error(error);

            alert("Tag Update Failed");
        }
    };

    return (

        <div>
            <FolderTree files={files} />

            <h2>Uploaded Files</h2>
            

            <table
                border="1"
                style={{ margin: "auto" }}
            >

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>File Name</th>
                        <th>File Type</th>
                        <th>Tags</th>
                        <th>Download</th>
                        <th>Rename</th>
                        <th>Add Tags</th>
                        <th>Delete</th>
                        <th>Preview</th>
                    </tr>
                </thead>

                <tbody>

                    {files.map((file) => (

                        <tr key={file.id}>

                            <td>{file.id}</td>
                            <td>{file.fileName}</td>
                            <td>{file.fileType}</td>
                            <td>{file.tags}</td>

                            <td>
                                <a
                                    href={`http://localhost:8080/api/download/${file.id}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Download
                                </a>
                            </td>

                            <td>
                                <button
                                    onClick={() =>
                                        renameFile(
                                            file.id,
                                            file.fileName
                                        )
                                    }
                                >
                                    Rename
                                </button>
                            </td>

                            <td>
                                <button
                                    onClick={() =>
                                        updateTags(
                                            file.id,
                                            file.tags
                                        )
                                    }
                                >
                                    Tags
                                </button>
                            </td>

                            <td>
                                <button
                                    onClick={() =>
                                        deleteFile(file.id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>

                            <td>
                                <button
                                    onClick={() =>
                                     window.open(
                                        `http://localhost:8080/api/preview/${file.id}`,
                                        "_blank"
                                    )
                                }
                            >
                         Preview
                    </button>
                    </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default FileList;