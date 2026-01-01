import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // TEMP credentials
  const TEMP_EMAIL = "test@gmail.com";
  const TEMP_PASSWORD = "1234567";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === TEMP_EMAIL && password === TEMP_PASSWORD) {
      alert("Login Successful ✅");
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password ❌");
    }
  };

  return (
    <section className="bg-gray-100 min-h-screen flex justify-center items-center p-4">
      <div className="bg-[#dfa674] rounded-2xl flex max-w-3xl p-5 w-full">

        <div className="md:w-1/2 w-full px-8 py-6">
          <h2 className="font-bold text-3xl text-[#002D74]">Login</h2>

          <div className="flex flex-col gap-4">
            <input
              className="p-2 mt-8 rounded-xl border"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="p-2 rounded-xl border"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="bg-[#002D74] text-white py-2 rounded-xl font-semibold"
              onClick={handleSubmit}
            >
              Login
            </button>
          </div>
        </div>

        <div className="md:block hidden w-1/2">
          <img
            className="rounded-2xl w-full"
            src="https://images.unsplash.com/photo-1552010099-5dc86fcfaa38?w=500"
            alt="login"
          />
        </div>

      </div>
    </section>
  );
}

export default Login;
