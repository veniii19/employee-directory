import React from "react";

const EmployeeCard = ({ name, role, image, onDelete }) => {
  return (
    <div className="employee-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
};

export default EmployeeCard;
