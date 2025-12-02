import { useState } from "react";

export default function Show() {
  let[view, setView] = useState([
    {
      userName: "vikram",
      remarks: "Grate person",
      rating: "3",
    },
  ]);

  return (
    <div>
      <h1>ALL Remark</h1>
      <div>
        <span>{view[0].remarks}</span>
        <span>{view[0].rating}</span>
        <span>{view[0].userName}</span>
      </div>
    </div>
  );
}
