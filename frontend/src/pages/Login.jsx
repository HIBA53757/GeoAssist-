
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

import { loginUser } from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    // Login mutation
    const loginMutation = useMutation({
        mutationFn: function (credentials) {
            return loginUser(
                credentials.email,
                credentials.password
            );
        },

        onSuccess: function (data) {
            // Store session
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            // Redirect according to role
            if (data.user.role === "client") {
                navigate("/client");
            } else if (data.user.role === "technicien") {
                navigate("/technicien");
            }
        }
    });

    function handleSubmit(event) {
        event.preventDefault();

        loginMutation.mutate({
            email: email,
            password: password
        });
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h1>GeoAssist</h1>

                <p>Connectez-vous à votre espace</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={function (event) {
                                setEmail(event.target.value);
                            }}
                            placeholder="Entrez votre email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Mot de passe
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={function (event) {
                                setPassword(event.target.value);
                            }}
                            placeholder="Entrez votre mot de passe"
                            required
                        />
                    </div>

                    {loginMutation.isError && (
                        <p className="error-message">
                            {loginMutation.error.response?.data?.message
                                || "Une erreur est survenue"}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loginMutation.isPending}
                    >
                        {loginMutation.isPending
                            ? "Connexion..."
                            : "Se connecter"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Login;
