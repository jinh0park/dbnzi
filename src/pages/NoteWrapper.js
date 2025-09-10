import Note from "./Note";
import { useParams } from "react-router-dom";

function NoteWrapper() {
  const { id } = useParams();
  return <Note id={id} key={id} />;
}

export default NoteWrapper;
