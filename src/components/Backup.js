import { useRef, useState } from "react";

const LocalStorageToObject = () => {
  const notes = JSON.parse(localStorage.getItem("notes"));
  const notesData = notes.notes.map((note) => {
    const item = JSON.parse(localStorage.getItem(`note-${note.id}`));
    item.title = notes.notes.find((n) => n.id === item.id).title;
    return item;
  });
  const token = localStorage.getItem("access_token");
  return {
    notes: notesData,
    access_token: token,
  };
};

// eslint-disable-next-line
const ObjectToLocalStorage = (notes) => {
  const notesLocalData = notes.map((note) => {
    localStorage.setItem(
      `note-${note.id}`,
      JSON.stringify({
        id: note.id,
        content: note.content,
        memo: note.memo,
      })
    );

    return {
      id: note.id,
      title: note.title,
    };
  });

  localStorage.setItem(
    "notes",
    JSON.stringify({
      notes: notesLocalData,
    })
  );
};

function Backup() {
  const downloadButton = useRef();
  const [downloadUrl, setDownloadUrl] = useState("");
  const download = () => {
    const data = LocalStorageToObject();
    const json = JSON.stringify(data);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    setDownloadUrl(url);
  };
  return (
    <div>
      <a
        ref={downloadButton}
        onClick={download}
        href={downloadUrl}
        download={"test.json"}
      >
        Export
      </a>
      Import
    </div>
  );
}

export default Backup;
