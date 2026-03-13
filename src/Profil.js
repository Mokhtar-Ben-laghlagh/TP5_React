import { useContext, useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
    const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);
    const [nomInput, setNomInput] = useState('');

    const deconnexion = () => {
        setUtilisateur({ nom: '', connecte: false });
        setNomInput('');
    };

    const connexion = (e) => {
        e.preventDefault();
        if (nomInput.trim()) {
            setUtilisateur({ nom: nomInput.trim(), connecte: true });
            setNomInput('');
        }
    };

    return (
        <div className="profil-container">
            {utilisateur.connecte ? (
                <>
                    <p>Bienvenue, <strong>{utilisateur.nom}</strong> !</p>
                    <button onClick={deconnexion}>Se déconnecter</button>
                </>
            ) : (
                <>
                    <p>Veuillez vous connecter.</p>
                    <form onSubmit={connexion}>
                        <input
                            type="text"
                            value={nomInput}
                            onChange={(e) => setNomInput(e.target.value)}
                            placeholder="Votre nom"
                        />
                        <button type="submit">Se connecter</button>
                    </form>
                </>
            )}
        </div>
    );
}

export default Profil;