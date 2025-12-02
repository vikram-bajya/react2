import { useState } from "react";

export default function Form() {
  let [formData, setFormData] = useState({
    fullName: "",
    userName: "",
  });
  let handelNameChang = (event) => {
    let nameUser = event.target.name;
    let userValue = event.target.value;
    setFormData((currVale) => {
      return { ...currVale, [event.target.name]: event.target.value };
    });
  };
  return (
    <form>
      <label htmlFor="fullUser">User Name</label>
      <input
        placeholder="enetr"
        value={formData.fullName}
        onChange={handelNameChang}
        type="text"
        id="fullUser"
        name="fullName"
      />
      input
      <button>sun=bmit</button>
    </form>
  );
}
