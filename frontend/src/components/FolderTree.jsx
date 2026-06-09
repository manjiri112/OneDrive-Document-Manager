import Tree from "rc-tree";
import "rc-tree/assets/index.css";

function FolderTree({ files }) {

    console.log(files);

    const treeData = [
        {
            title: "OneDrive",
            key: "onedrive",
            children: [
                {
                    title: "Documents",
                    key: "documents",
                    children: files.map(file => ({
                        title: file.fileName,
                        key: file.id.toString()
                    }))
                }
            ]
        }
    ];

    return (
        <div>
            <h3>Folder Tree</h3>

            <Tree
                treeData={treeData}
                defaultExpandAll={true}
            />
        </div>
    );
}

export default FolderTree;