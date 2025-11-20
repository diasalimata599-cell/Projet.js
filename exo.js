//Partie1: Manipulation des chaînes de caractères

//Instruction1:

//Inverser une chaîne de caractères : Écrivez une fonction qui inverse une chaîne de caractères donnée.

function inverseChaine(chaine) {

   return chaine.split('').reverse().join('');

}



//Instruction2:

//Compter les caractères : Créez une fonction qui compte le nombre de caractères dans une chaîne de caractères.

function compterCaractères(chaine) {

return chaine.length;

}


//Instruction3:

//Mise en majuscules des mots : implémentez une fonction qui met en majuscule la première lettre de chaque mot d’une phrase.

function  majusculeMots(phrase){

   return phrase

   .split(' ')

   .map(mot => mot.charAt(0).toUpperCase + mot.slice(1) )

   .join(' ');

}





//Partie2: Fonction de tableau

//Instrution1:

//Trouver le maximum et le minimum : Écrivez des fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.ction1:

//Maximum

function trouverMax(tableau){

   return Math.max(...tableau);

}

//Minimum

function trouverMin(tableau){

   return Math.min(...tableau);

}


//Instruction2:

//Somme d'un tableau : Créez une fonction qui calcule la somme de tous les éléments d'un tableau.

function sommeTableau(tableau){

   return tableau.reduce((acc, val) => acc + val, 0);

}

//Instruction3:

//Filtrer un tableau : implémentez une fonction qui filtre les éléments d’un tableau en fonction d’une condition donnée.

function filtreTableau(tableau, condition){

   return tableau.filter(condition);

// Exemple condition: filtrer les nombres pairs

console.log(filtrerTableau([3, 8, 1, 10, 5], x => x % 2 === 0));

// ➞ [8, 10]

}





//Partie3: Foncion Mahémaique

//Insrucion1: Factorielle : Écrivez une fonction pour calculer la factorielle d'un nombre donné.

function facorielle(n){

   if (n === 0 || n === 1) return 1;

   return n * facorielle(n - 1);

}

//Instruction2:Vérification des nombres premiers : Créez une fonction pour vérifier si un nombre est premier ou non.

function estPremier(n) {

  if (n <= 1) return false;

  for (let i = 2; i <= Math.sqrt(n); i++) {

    if (n % i === 0) return false;

  }

  return true;

}

//Instruction3: Suite de Fibonacci : Implémentez une fonction qui génère la suite de Fibonacci jusqu'à un nombre donné de termes. 

function Fibonacci(n){

   let suite = [0, 1];

   for (let i = 2; i < n ; i++) {

      suite.push (suite[i - 1] + suite[i - 2]);

   }

  return suite.slice(0, n)

}










