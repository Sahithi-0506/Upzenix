import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    countryCode: "+91",
    phone: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let tempErrors = {};

    if (!userInfo.firstName) tempErrors.firstName = "First name is required";
    if (!userInfo.email.includes("@")) tempErrors.email = "Enter a valid email";
    if (userInfo.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";
    if (userInfo.pan.length !== 10)
      tempErrors.pan = "PAN must be 10 characters";
    if (userInfo.aadhaar.length !== 12)
      tempErrors.aadhaar = "Aadhaar must be 12 digits";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      navigate("/result", { state: userInfo });
    }
  };

  return (
    <div className="form-container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        {/* First Name */}
        <div className="input-group">
          <input
            name="firstName"
            placeholder="First Name"
            onChange={handleChange}
          />
          <p className="error">{errors.firstName}</p>
        </div>

        {/* Last Name */}
        <div className="input-group">
          <input
            name="lastName"
            placeholder="Last Name"
            onChange={handleChange}
          />
        </div>

        {/* Username */}
        <div className="input-group">
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>
        </div>

        {/* Password with Eye Icon */}
        <div className="input-group password-box">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
          <p className="error">{errors.password}</p>
        </div>

        {/* Phone with Country Code */}
        <div className="input-group phone-box">
          <select
            name="countryCode"
            value={userInfo.countryCode}
            onChange={handleChange}
          >
            <option value="+91">+91 (IN)</option>
            <option value="+1">+1 (US)</option>
            <option value="+44">+44 (UK)</option>
          </select>

          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />
        </div>

        {/* Country */}
        <div className="input-group">
          <input
            name="country"
            placeholder="Country"
            onChange={handleChange}
          />
        </div>

        {/* City */}
        <div className="input-group">
          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
        </div>

        {/* PAN */}
        <div className="input-group">
          <input
            name="pan"
            placeholder="PAN Number"
            onChange={handleChange}
          />
          <p className="error">{errors.pan}</p>
        </div>

        {/* Aadhaar */}
        <div className="input-group">
          <input
            name="aadhaar"
            placeholder="Aadhaar Number"
            onChange={handleChange}
          />
          <p className="error">{errors.aadhaar}</p>
        </div>

        <button className="submit-btn" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormPage;
