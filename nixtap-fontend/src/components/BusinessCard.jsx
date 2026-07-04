import { QRCodeCanvas } from "qrcode.react";

function BusinessCard({ cardData }) {

    const qrData = `
Name: ${cardData.name}
Designation: ${cardData.designation}
Company: ${cardData.company}
Email: ${cardData.email}
Phone: ${cardData.phone}
Website: ${cardData.website}
LinkedIn: ${cardData.linkedin}
GitHub: ${cardData.github}
`;

    return (
        <div className="card-section">

            <h2>Business Card Preview</h2>

            <div className="business-card">

                <h3>{cardData.name || "Your Name"}</h3>

                <p>{cardData.designation || "Designation"}</p>

                <p>{cardData.company || "Company Name"}</p>

                <hr />

                <p>📧 {cardData.email || "Email"}</p>

                <p>📞 {cardData.phone || "Phone Number"}</p>

                <p>🌐 {cardData.website || "Website"}</p>

                <p>💼 {cardData.linkedin || "LinkedIn Profile"}</p>

                <p>💻 {cardData.github || "GitHub Profile"}</p>

                <div className="qr-code">
                    <QRCodeCanvas
                        value={qrData}
                        size={150}
                        level="H"
                        includeMargin={true}
                    />
                </div>

            </div>

        </div>
    );
}

export default BusinessCard;