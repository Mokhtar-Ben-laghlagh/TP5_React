import { useState } from 'react';

function FormulaireInscription() {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        motDePasse: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(
            `Inscription tentée !\n` +
            `Nom: ${formData.nom}\n` +
            `Email: ${formData.email}\n` +
            `Mot de passe: ${formData.motDePasse.length} caractères`
        );
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom complet"
                required
            />
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
            />
            <input
                type="password"
                name="motDePasse"
                value={formData.motDePasse}
                onChange={handleChange}
                placeholder="Mot de passe"
                required
            />
            <button type="submit">S'inscrire</button>
        </form>
    );
}

export default FormulaireInscription;