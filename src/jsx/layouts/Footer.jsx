
const Footer = (props) => {
  let d = new Date();
  return (
    <div className={`footer ${props.changeFooter}`}>
      <div className="copyright">
        <p>
          Copyright © {d.getFullYear()} U DEVS PVT LTD. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
