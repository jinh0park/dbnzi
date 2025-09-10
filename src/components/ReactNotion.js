import "react-notion/src/styles.css";
import { useState, useEffect } from "react";
import { NotionRenderer } from "react-notion";
import axios from "axios";

export default function ReactNotion({ notionPageId }) {
  const [response, setResponse] = useState({});

  useEffect(() => {
    axios
      .get(`https://roan-raclette-7eb.notion.site/${notionPageId}`)
      .then(({ data }) => {
        setResponse(data);
      });
  });

  return (
    Object.keys(response).length && (
      <NotionRenderer blockMap={response} fullPage={true} />
    )
  );
}
