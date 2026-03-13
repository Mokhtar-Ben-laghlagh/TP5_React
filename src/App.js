import { useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import FormulaireInscription from './FormulaireInscription';
import TemperatureConvertor from './TemperatureConvertor';
import Profil from './Profil';
import './style.css';

function App() {
    const [utilisateur, setUtilisateur] = useState({
        nom: 'Alice',
        connecte: true
    });

    return (
        <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
            <div className="App">
                <h1>TP React Débutant</h1>

                <section>
                    <h2>Formulaire Contrôlé</h2>
                    <FormulaireControle />
                </section>

                <section>
                    <h2>Formulaire Non-Contrôlé</h2>
                    <FormulaireNonControle />
                </section>

                <section>
                    <h2>Inscription</h2>
                    <FormulaireInscription />
                </section>

                <section>
                    <h2>Conversion Température</h2>
                    <TemperatureConvertor />
                </section>

                <section>
                    <h2>Profil Utilisateur</h2>
                    <Profil />
                </section>
            </div>
        </UtilisateurContext.Provider>
    );
}

export default App;