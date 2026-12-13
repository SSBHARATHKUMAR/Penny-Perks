import React, { useState }
from "react";

import api
from "../services/api";

function Pricing() {

  const [data,setData] =
  useState({

    name:"",
    company:"",
    projectType:""
  });

  const submit =
  async(e)=>{

    e.preventDefault();

    await api.post(
      "/pricing",
      data
    );

    alert(
      "Request Sent"
    );

  };

  return (

    <form onSubmit={submit}>

      <input
      placeholder="Name"
      onChange={(e)=>
      setData({
        ...data,
        name:e.target.value
      })}
      />

      <button>
        Request Quote
      </button>

    </form>

  );

}

export default Pricing;
