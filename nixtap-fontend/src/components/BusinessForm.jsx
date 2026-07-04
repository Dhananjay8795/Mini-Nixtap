
function BusinessForm({ formData, handleChange, generateCard }) {
    return (
        <div className="form-section">

            <h2>Business Information</h2>

            <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
            />

            <input
                type="text"
                name="designation"
                placeholder="Designation"
                value={formData.designation}
                onChange={handleChange}
            />

            <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
            />

            <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
            />

            <input
                type="text"
                name="website"
                placeholder="Website"
                value={formData.website}
                onChange={handleChange}
            />

            <input
                type="text"
                name="linkedin"
                placeholder="LinkedIn Profile"
                value={formData.linkedin}
                onChange={handleChange}
            />

            <input
                type="text"
                name="github"
                placeholder="GitHub Profile"
                value={formData.github}
                onChange={handleChange}
            />

            <button onClick={generateCard}>
                Generate Business Card
            </button>

        </div>
    );
}

export default BusinessForm;