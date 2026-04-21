 import React from "react";

const Footer = () => {
  var d = new Date();
  return (
    <div className="footer">
      <div className="copyright">
        <p>
          Copyright © Designed &amp; Developed by{" "}
          Global Digital Care 
          {d.getFullYear()}
        </p>
      </div>
    </div>
  );
};

export default Footer;
