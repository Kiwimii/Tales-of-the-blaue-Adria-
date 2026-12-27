// The last exchange follows from the answer, not the position of a button.
// For each line the first response is the counter, then the compromise, then the trap.
const lines=[
  ['„Dein Zelt steht auf meinem Platz!“',
    ['Die Platznummer zeigen','Einen Hering versetzen','Das Zelt abbauen'],
    ['Ronny liest seine eigene Nummer falsch herum.','Er misst jetzt in Heringen.','Er bestellt schon den Umzugswagen.']],
  ['„Ich erklär dir das ganz kurz.“',
    ['Eine Stoppuhr anbieten','Eine Frage erlauben','Ganz von vorn, bitte!'],
    ['Schon die Einleitung dauert acht Minuten.','Die Frage hat drei Unterpunkte.','Er holt den zweiten Ordner.']],
  ['„Hier war schon immer Nachtruhe!“',
    ['Flüstern lassen','Die Musik leiser drehen','Lauter widersprechen'],
    ['Ronny schreit „Pssst!“ und weckt den Platz.','Er hört jetzt nur noch die Grillen.','Gundula hat euch beide gehört.']],
  ['„Das steht in der Platzordnung!“',
    ['Den Absatz vorlesen lassen','Gemeinsam nachsehen','Einfach unterschreiben'],
    ['Er hat die Speisekarte dabei.','Die Suche dauert bis zur Pommespause.','Du hast den Spüldienst übernommen.']],
  ['„Alle hier sind meiner Meinung!“',
    ['Handzeichen erbitten','Einen Zeugen fragen','Selbst die Hand heben'],
    ['Nur Ronny hebt die Hand. Zweimal.','Ein Zeuge liegt schon im Zelt.','Jetzt sind sie zu zweit.']],
  ['„Über die Linie zählt der Wurf nie!“',
    ['Seine Fußspuren zeigen','Die Linie nachziehen','Die Niederlage zugeben'],
    ['Zwei Sandalenabdrücke. Beide von Ronny.','Die Linie ist jetzt ein Graben.','Er improvisiert eine Siegerehrung.']],
  ['„Mein Grill ist der einzige erlaubte!“',
    ['Gundulas Grill zeigen','Würstchen teilen','Den Rost abgeben'],
    ['Gundula reicht ihm wortlos die Zange.','Er diskutiert nur noch über Senf.','Er nimmt auch die Kohle mit.']],
  ['„Wer zuerst da war, hat recht!“',
    ['Das Ankunftsfoto zeigen','Die Uhrzeiten vergleichen','Seine Uhr entscheiden lassen'],
    ['Auf dem Foto parkt er gerade ein.','Ronny beantragt die Sommerzeit.','Seine Uhr geht seit Freitag falsch.']],
  ['„Ich habe nie widersprochen!“',
    ['Seinen ersten Satz zitieren','Einen Vergleich anbieten','„Stimmt, Ronny.“'],
    ['Ronny widerspricht sich beim Widersprechen.','Er nennt es einen halben Sieg.','Er schreibt ein Protokoll.']],
] as const;

export class Duel {
  topic=0;
  choice=-1;
  enemy=0;
  player=0;
  order=[0,1,2];
  get line(){return lines[this.topic][0];}
  get options(){return this.order.map(i=>lines[this.topic][1][i]);}

  deal(stage:number,random:()=>number){
    // Escalate from a dispute to rules and then to his closing argument.
    this.topic=stage*3+(stage===0?Math.floor(random()*3):(this.topic+this.order[this.choice]+1)%3);
    this.choice=-1;
    this.order=[0,1,2];
    for(let i=2;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [this.order[i],this.order[j]]=[this.order[j],this.order[i]];
    }
  }

  respond(choice:number){
    this.choice=choice;
    const rank=this.order[choice];
    const points=[100,55,5][rank];
    this.enemy=Math.min(100,this.enemy+[46,21,0][rank]);
    this.player=Math.min(100,this.player+[0,17,40][rank]);
    return {points,message:lines[this.topic][2][rank]};
  }
}
