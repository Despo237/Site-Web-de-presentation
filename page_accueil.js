
/*****************Controle de saisie des champs*******************/


let hauteur , largeur;
  hauteur=screen.height;
  largeur=screen.width;
  
  console.log( "votre écran a une hauteur de:" +hauteur+ "et une largeur de : " +largeur)

  let punchline = "Bonjour chez :"
  punchline += "WILFRED"
 
  console.log(punchline)
  // initialisation de la variable

  let totalLivre = 500
  totalLivre+=500;
  console.log(String(totalLivre))

  // Les objets en javaScript

  let MesHobbies = {
    hobbies1: "informatique",
    hobbies2: "Basketball",
    hobbies3: "Jeu d\'echec, Lecture",
    hobbies4: 'trading',
    hobbies5: 'lecture'
  }
  console.log("Hello my name is Wilfred, I have many hobbies , they  are :" +MesHobbies.hobbies1+ '\n' , +MesHobbies.hobbies2+ 
    '\n' , +MesHobbies.hobbies3+ '\n' , +MesHobbies.hobbies4+ '\n' , +MesHobbies.hobbies5)
  

    //  Les tableau en javaScript
    // the list de my son prefer
    const playList = ["Udeyfa" , 'Youssoupha' , 'La Fouine' , 'Ninho', ' Lefa']
    for(let index = 0 ; index<= playList.length; idex++){
      console.log(playList[index++])
    }
 
    console.log(playList.length )

    

