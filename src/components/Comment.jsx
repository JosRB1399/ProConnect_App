import React from "react";
import "./Comment.css";

// 🖼️ Importa tus imágenes locales
import RosaPhoto from "../assets/RosaBL_FD.png";
import JessicaPhoto from "../assets/JessicaRB_BD.png";
import AngelicaPhoto from "../assets/AngelicaBT_UI.png";

const defaultComments = [
  {
    name: "Rosa Bravo Levano",
    role: "Frontend Developer",
    text: "Trabajar con el equipo de ProConnect fue una experiencia increíble. El diseño y la implementación del frontend fluyeron perfectamente gracias a la comunicación constante y el enfoque en los detalles.",
    stars: 5,
    photo: RosaPhoto, // ✅ Imagen local
  },
  {
    name: "Jessica Rubio Bravo",
    role: "Backend Developer",
    text: "El entorno de trabajo fue muy colaborativo y enfocado en la eficiencia. Me encantó cómo se integraron las APIs y cómo se manejó la arquitectura del proyecto.",
    stars: 5,
    photo: JessicaPhoto, // ✅ Imagen local
  },
  {
    name: "Angelica Bardales Tantaches",
    role: "UI/UX Designer",
    text: "El proceso creativo fue fascinante. Diseñamos interfaces limpias y centradas en la experiencia del usuario, logrando un equilibrio perfecto entre funcionalidad y estética.",
    stars: 4,
    photo: AngelicaPhoto, // ✅ Imagen local
  },
];

const Comment = ({ text }) => {
  // Si el comentario tiene solo texto (agregado por usuario)
  if (text) {
    return (
      <div className="comment-card user-comment">
        <div className="comment-photo">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
            alt="Usuario"
          />
        </div>
        <div className="comment-content">
          <h3>Usuario Anónimo</h3>
          <p className="role">Mi experiencia</p>
          <div className="stars">★★★★★</div>
          <blockquote>{text}</blockquote>
        </div>
      </div>
    );
  }

  // Si no tiene texto (comentarios fijos)
  return (
    <div className="comments-container">
      {defaultComments.map((comment, index) => (
        <div className="comment-card" key={index}>
          <div className="comment-photo">
            <img src={comment.photo} alt={comment.name} />
          </div>
          <div className="comment-content">
            <h3>{comment.name}</h3>
            <p className="role">{comment.role}</p>
            <div className="stars">
              {"★".repeat(comment.stars)}
              {"☆".repeat(5 - comment.stars)}
            </div>
            <blockquote>{comment.text}</blockquote>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Comment;
