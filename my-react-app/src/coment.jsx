import { useState } from "react";

export default function Coment() {
  let [comentData, setComentData] = useState({
    userName: "",
    remarks: "",
    rating: "",
  });
  let update = (event) => {
    setComentData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handling = (event) => {
    console.log(comentData);
    event.preventDefault();
    setComentData({
      userName: "",
      remarks: "",
      rating: "",
    });
  };

  return (
    <form>
      <label htmlFor="userName">Username</label>
      <input
        placeholder="enter user name"
        onChange={update}
        value={comentData.userName}
        type="text"
        name="userName"
        id="userName"
      />
      <br />

      <br />
      <label htmlFor=" remarks">Remark</label>
      <textarea
        placeholder="enter remark"
        type="text"
        value={comentData.remarks}
        name="remarks"
        id="remarks"
        onChange={update}
      />
      <br />

      <br />
      <label htmlFor="rating">Raring</label>
      <input
        type="number"
        min={1}
        max={5}
        name="rating"
        id="rating"
        value={comentData.rating}
        onChange={update}
      />

      <button onClick={handling}>submit</button>
    </form>
  );
}
