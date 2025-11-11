import React, { useState } from "react";
import CommentForm from "./components/CommentForm.jsx";
import Comment from "./components/Comment.jsx";
import "./styles.css";

function App() {
  const [comments, setComments] = useState([]);

  const addComment = (newCommentText) => {
    const newComment = { id: Date.now(), text: newCommentText };
    setComments([...comments, newComment]);
  };

  return (
    <div className="container">
      <h1 className="comment-title-box">🗨️ ProConnect — Zona de Comentarios</h1>

      {/* 💎 Comentarios fijos del equipo */}
      <Comment />

      {/* 🧩 Formulario controlado */}
      <CommentForm addComment={addComment} />

      {/* 💬 Comentarios dinámicos del usuario */}
      <div className="comments-list">
        {comments.map((comment) => (
          <Comment key={comment.id} text={comment.text} />
        ))}
      </div>
    </div>
  );
}

export default App;
