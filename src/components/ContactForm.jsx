import React from "react";

const ContactForm = () => {
  return (
    <div>
      <form className="text-xl" >
        <input type="text" placeholder="Name" />
        <br />
        <input type="email" placeholder="email" />
        <br />
        <textarea name="" id="" placeholder="Message"></textarea>
              <br />
              <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactForm;
