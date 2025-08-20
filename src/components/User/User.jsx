import React from "react";
import { useParams } from "react-router-dom";
function User() {
  const { userid } = useParams();
  return (
    <div className="bg-orange-500 text-black text-center text-3xl">
      User : {userid}
    </div>
  );
}

export default User;
