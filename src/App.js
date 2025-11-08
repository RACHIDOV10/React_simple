// App.js
import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';

function App() {
  const utilisateur = { photo: '/user.png' };
  const courses = ['Pommes', 'Lait', 'Pain'];
  return (
    <div>
      <HelloWorld />
      <Greeting prenom="RACHID" />
      <Profil utilisateur={utilisateur} taille={150} />
      
      <h1>Liste de voitures</h1>
      <Voiture marque="Toyota" modele="Corolla" couleur="Rouge" />
      <Voiture marque="BMW" modele="X5" couleur="Noir" />
      <Voiture marque="Tesla" modele="Model 3" couleur="Blanc" />


      <h1>Ma liste de courses</h1>
      <ListeCourses elements={courses} />
    


    </div>
    
  );
}


export default App;
