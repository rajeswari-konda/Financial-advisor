import React from 'react';

function ContactUs() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>
          Name:<br />
          <input type="text" name="name" required />
        </label><br />
        <label>
          Email:<br />
          <input type="email" name="email" required />
        </label><br />
        <label>
          Message:<br />
          <textarea name="message" rows="5" required></textarea>
        </label><br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ContactUs;
