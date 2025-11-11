import React, { useState } from "react";
import useActionState from "../hooks/useActionState.jsx";

function CommentForm({ addComment }) {
  const [commentText, setCommentText] = useState("");

  // ⚙️ Acción simulada (useActionState)
  const submitCommentAction = async (formData) => {
    const { text } = formData;

    if (!text.trim()) {
      return { success: false, message: "❌ El comentario no puede estar vacío." };
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { success: true, message: "✅ Comentario enviado con éxito.", payload: text };
  };

  const [submit, state] = useActionState(submitCommentAction, null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submit({ text: commentText });

    if (result.success) {
      addComment(commentText);
      setCommentText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <textarea
        value={commentText}
        onChange={(e) => setCommentText(e.target.value)}
        placeholder="Escribe tu comentario aquí..."
      ></textarea>

      <button type="submit" disabled={state?.isPending}>
        {state?.isPending ? "Enviando..." : "Enviar comentario"}
      </button>

      {state?.data && (
        <p className={state.data.success ? "success" : "error"}>
          {state.data.message}
        </p>
      )}
    </form>
  );
}

export default CommentForm;
