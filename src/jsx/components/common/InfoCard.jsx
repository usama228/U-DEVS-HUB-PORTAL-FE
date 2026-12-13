/**
 * Card with title, text and an optional action (button, chips...).
 * `accent` adds the 4px ocean top border from the design.
 *
 * Usage:
 *   <InfoCard accent title="Order a service" text="Web Hosting · Servers · VPS">
 *     <button className="btn btn-primary btn-sm">Browse services</button>
 *   </InfoCard>
 */
const InfoCard = ({ title, text, accent = false, children }) => (
    <div className={`card ${accent ? 'card-accent' : ''}`}>
        <div className="card-body">
            <h3 className="mb-1">{title}</h3>
            {text && <p className="mb-2">{text}</p>}
            {children}
        </div>
    </div>
);

export default InfoCard;
