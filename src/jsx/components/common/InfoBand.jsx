/**
 * Ice-blue strip with a title, a line of text and an action on the right
 * (design: "Today · FS-01 Full Stack  [Mark attendance]").
 *
 * Usage:
 *   <InfoBand title="Next class · today 5:00 PM" text="Full Stack · FS-01">
 *     <button className="btn btn-gradient">Join class</button>
 *   </InfoBand>
 */
const InfoBand = ({ title, text, children }) => (
    <div className="info-band">
        <div>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
        </div>
        {children}
    </div>
);

export default InfoBand;
