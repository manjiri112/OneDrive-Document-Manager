import { useState } from "react";
import axios from "axios";

function UploadFile({ refreshFiles }) {

    const [file, setFile] = useState(null);

    const uploadFile = async () => {

    if (!file) {
        alert("Please select a file");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

        await axios.post(
            "http://localhost:8080/api/upload",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        alert("File Uploaded Successfully");

        window.dispatchEvent(new Event("fileUploaded"));

    } catch (error) {

        console.error("UPLOAD ERROR:", error);

        if (error.response) {
            console.log("Response:", error.response.data);
            console.log("Status:", error.response.status);
        }
    }
};

    return (

        <div>

            <input
                type="file"
                onChange={(e) =>
                    setFile(e.target.files[0])
                }
            />

            <br /><br />

            <button onClick={uploadFile}>
                Upload
            </button>

        </div>
    );
}

export default UploadFile;