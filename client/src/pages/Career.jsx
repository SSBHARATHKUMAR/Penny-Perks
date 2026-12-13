import React, { useState }
from "react";

import api
from "../services/api";

function Career() {

  const [form,setForm] =
  useState({

    fullName:"",
    email:"",
    phone:"",
    college:""

  });

  const submitForm =
  async(e)=>{

    e.preventDefault();

    await api.post(
      "/internships",
      form
    );

    alert(
      "Application Submitted"
    );

  };

  return (

    <form onSubmit={submitForm}>

      <input
      placeholder="Full Name"
      onChange={(e)=>
      setForm({
        ...form,
        fullName:e.target.value
      })}
      />

      <input
      placeholder="Email"
      onChange={(e)=>
      setForm({
        ...form,
        email:e.target.value
      })}
      />

      <button>
        Apply
      </button>

    </form>

  );

}

export default Career;
