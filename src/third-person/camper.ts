import * as THREE from 'three';
import { batchScenery } from './landscape';

export interface PersonStyle {
  skin: number;
  shirt: number;
  trousers: number;
  hair: number;
  name: string;
  role: string;
}

type Slice = [height:number, width:number, depth:number, front?:number];
type XYZ = [number,number,number];
const sides=[-1,1];
const linen=0xfff0d7, ink=0x202431, brass=0xedb449;
const tint=(color:number,other:number,t:number)=>new THREE.Color(color).lerp(new THREE.Color(other),t).getHex();

// Stack elliptical sections around the vertical axis. Shared ring vertices give
// the cheeks, jaw, shoulders and clothing a continuous normal at the seam.
function loft(rows:Slice[],n:number){
  const positions:number[]=[],triangles:number[]=[];
  rows.forEach(([y,w,d,z=0],row)=>{
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n;
      positions.push(w*Math.sin(a),y,z+d*Math.cos(a));
      const l=row*n+i,r=row*n+(i+1)%n;
      if(row)triangles.push(l-n,r-n,l,l,r-n,r);
    }
  });
  const last=n*(rows.length-1);
  for(let i=1;i<n-1;i++)triangles.push(0,i+1,i,last,last+i,last+i+1);
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

function wardrobe(style:PersonStyle){
  const {name,shirt}=style;
  const gundula=name==='Gundula', ronny=name.includes('Ronny'), manni=name.startsWith('Manni');
  const female=['Jule','Susi','Kira','Gundula'].includes(name);
  const hair=gundula?0xe4ddcd:name==='Jule'?0x773620:name==='Susi'?0xaa692c:style.hair;
  const polo=ronny||['Felix','René','Schubert','Danny'].includes(name);
  const broad=manni||ronny||name==='Gregor'||name==='Uli';
  return {name,shirt,hair,gundula,ronny,manni,female,polo,broad,
    beard:manni||['Gregor','Lars','Schubert'].includes(name),
    glasses:gundula||['André','Danny','Kira','Felix'].includes(name),
    plain:!name, dark:tint(shirt,ink,.56), light:tint(shirt,linen,.36),
    sport:name==='Jule'||name==='Masl', long:['Kira','Susi','Schubert'].includes(name)};
}

// Local +Z points forward. Build the costume and features once, then merge
// everything that moves together, including all the small facial details.
export function camper(style: PersonStyle, animated:boolean):THREE.Group{
  const {skin,trousers}=style;
  const {name,shirt,hair,gundula,ronny,manni,female,polo,broad,beard,glasses,plain,dark,light,sport,long}=wardrobe(style);
  const shadow=tint(skin,0x732f26,.42), lips=tint(skin,0x8c3328,.74);
  const hairLight=tint(hair,0xbe8661,.12), hairDark=tint(hair,0x211c23,.38);
  const group=(x=0,y=0,z=0)=>{
    const g=new THREE.Group(); g.position.set(x,y,z); return g;
  };
  const root=group(),body=group(),head=group(0,1.825,.02),eyes=group(0,.009,0);
  const arms:THREE.Group[]=[],legs:THREE.Group[]=[],knees:THREE.Group[]=[];
  const materials=new Map<number,THREE.MeshStandardMaterial>();
  function part(parent:THREE.Group,geo:THREE.BufferGeometry,color:number,x=0,y=0,z=0){
    if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color}));
    const m=new THREE.Mesh(geo,materials.get(color));
    m.position.set(x,y,z);m.castShadow=true;m.userData.rigid=true;
    parent.add(m);return m;
  }
  const sphere=new THREE.SphereGeometry(1,animated?12:8,animated?8:6);
  const cube=new THREE.BoxGeometry();
  function oval(g:THREE.Group,color:number,x:number,y:number,z:number,a:number,b:number,c:number){
    const m=part(g,sphere,color,x,y,z);m.scale.set(a,b,c);return m;
  }
  function box(g:THREE.Group,color:number,x:number,y:number,z:number,a:number,b:number,c:number){
    const m=part(g,cube,color,x,y,z);m.scale.set(a,b,c);return m;
  }
  function seam(g:THREE.Group,color:number,r:number,...points:XYZ[]){
    const line=new THREE.CatmullRomCurve3(points.map(([x,y,z])=>new THREE.Vector3(x,y,z)));
    return part(g,new THREE.TubeGeometry(line,points.length*2,r,5,false),color);
  }
  const shape=(g:THREE.Group,c:number,rows:Slice[],n=10)=>part(g,loft(rows,n),c);
  // Slim chin, cheekbones, temples, forehead and back of the skull.
  shape(head,skin,[[-.172,.048,.048,.07],[-.148,broad?.116:.095,.103,.044],
    [-.102,.141,.137,.02],[-.046,.164,.158,.009],[.008,.169,.164],
    [.05,.171,.171,-.002],[.11,.16,.165,-.007],[.164,.125,.138,-.01],
    [.192,.075,.09,-.01],[.201,.018,.03]],animated?24:16);
  head.scale.x=broad?1.06:female?.94:1;
  const brow=gundula?0x746056:hairDark;
  const iris=female?0x366254:ronny?0x47697c:0x643b23;
  for(const s of sides){
    oval(head,skin,.166*s,-.022,0,.033,.052,.025);
    oval(head,shadow,.18*s,-.02,.016,.014,.028,.01);
    if(female||name==='René'&&s>0)oval(head,brass,.177*s,-.066,.016,.012,.014,.012);
    const x=.067*s;
    oval(eyes,0xfff4df,x,0,.151,.041,.025,.014).rotation.y=s*.37;
    oval(eyes,iris,x,0,.164,.021,.024,.009);
    oval(eyes,0x1b171e,x,.002,.171,.013,.017,.005);
    oval(eyes,0xffffff,x-.006,.011,.176,.0058,.0058,.003);
    seam(eyes,brow,.004,[.027*s,.003,.162],[.066*s,.023,.16],[.104*s,.006,.134]);
    const frown=ronny||gundula;
    seam(head,brow,female?.008:.011,[.025*s,frown?.046:.059,.168],
      [.07*s,frown?.065:.071,.157],[.115*s,.053,.125]);
    if(glasses){
      const frame=part(head,new THREE.TorusGeometry(.056,.0065,5,20),ink,x,.006,.185);
      frame.scale.y=.82;frame.rotation.y=s*.16;
      if(name==='Felix'||name==='Danny')oval(head,0x324256,x,.006,.185,.054,.044,.008).rotation.y=s*.16;
      seam(head,ink,.005,[.12*s,.013,.174],[.161*s,.017,.1],[.18*s,.02,0]);
    }
    if(!beard&&female)oval(head,tint(skin,0xe87860,.45),.098*s,-.032,.136,.028,.011,.004).rotation.y=s*.62;
  }
  if(glasses)box(head,ink,0,.014,.192,.032,.01,.009);
  oval(head,skin,0,-.013,.16,.022,.051,.021);
  oval(head,tint(skin,0xcb775a,.27),0,-.047,.18,.029,.022,.027);
  for(const s of sides)oval(head,shadow,.017*s,-.057,.196,.007,.004,.004);
  const smile=ronny||gundula?-.107:-.083;
  oval(head,lips,0,-.103,.159,.039,.012,.006);
  seam(head,0x612d29,.005,[-.052,smile,.15],[0,-.094,.165],[.052,smile+.006,.15]);
  if(beard||name==='Olli'){
    if(beard)shape(head,hairDark,[[-.2,.047,.046,.069],[-.17,.117,.113,.044],
      [-.126,.148,.144,.012],[-.106,.151,.146,.006],[-.042,.162,.109,-.001]],14);
    for(const s of sides){
      oval(head,hair,.036*s,-.076,.164,.044,.016,.015).rotation.z=-s*.32;
      if(beard)oval(head,hair,.124*s,-.093,.065,.027,.077,.041).rotation.z=-s*.34;
    }
  }
  // Fade, side part, curls, tied hair or longer locks, plus individual headwear.
  if(name!=='Uli'){
    oval(head,hairDark,0,.04,-.048,.181,.177,.155);
    oval(head,hair,0,.135,-.013,.179,.093,.194);
    for(const s of sides){
      oval(head,hairDark,.154*s,.062,.025,.028,.083,.086).rotation.x=-.3;
      if(long)oval(head,hair,.168*s,-.07,-.04,.054,.224,.117).rotation.z=s*.103;
    }
    if(long)oval(head,hairDark,0,-.095,-.128,.175,.213,.082);
    if(name==='Jule'||gundula){
      oval(head,hair,0,.156,-.177,.102,.107,.105);
      if(!gundula)oval(head,hair,0,.017,-.244,.065,.204,.063).rotation.x=.31;
      oval(head,shirt,0,.135,-.142,.092,.057,.086);
    }
    if(manni||name==='Lars'){
      const cap=manni?0xbe502c:dark;
      shape(head,cap,[[.089,.194,.196],[.152,.192,.197],[.211,.154,.167],[.25,.073,.081],[.258,.018,.016]],16);
      shape(head,tint(cap,ink,.23),[[.065,.199,.202],[.123,.199,.201]],16);
      if(manni)box(head,linen,0,.096,.203,.057,.04,.008);
      else oval(head,cap,0,.082,.182,.162,.019,.115);
    }else if(name==='René'||gundula||name==='Schima'||name==='Gregor'){
      for(let i=0;i<14;i++){
        const a=i*2.4,r=Math.sqrt(i/14);
        oval(head,i%3?hair:hairLight,Math.sin(a)*r*.151,.212-.09*r*r,Math.cos(a)*r*.156,.068,.066,.071);
      }
    }else if(!ronny){
      for(let i=0;i<6;i++){
        const x=(i-2.5)*.045;
        const lock=oval(head,i%2?hair:hairLight,x,.164-.38*Math.abs(x),.127-Math.abs(x)*.25,.052,.108,.059);
        lock.rotation.z=(i===5?1:-1)*.84;lock.rotation.x=-.27;
      }
    }else{
      // Close crop with a sharply cut hairline.
      shape(head,hair,[[.112,.166,.167],[.153,.163,.161],[.186,.129,.125],[.212,.082,.082]],18);
    }
  }else oval(head,hairDark,0,.006,-.074,.167,.112,.105);

  const width=broad?1.09:female?.92:1;
  shape(body,skin,[[1.5,.107,.105],[1.61,.086,.084],[1.735,.095,.102]],14);
  const waist=female?.187:broad?.237:.211;
  const chest=.25*width;
  shape(body,shirt,[[.926,.208,.136],[.948,.235,.16],[1.013,.228,.151],
    [1.052,.219,.156],[1.15,waist,.155],[1.29,chest*.94,.169],[1.411,chest,.175],
    [1.505,chest+.016,.149],[1.555,chest-.013,.12],[1.602,.119,.108]],16);
  shape(body,dark,[[.924,.215,.149],[.939,.235,.16]],14);
  shape(body,sport?linen:dark,[[1.588,.135,.119],[1.612,.117,.103]],14);
  oval(body,trousers,0,.936,0,.227,.098,.141);
  if(polo||gundula||manni){
    for(const s of sides){
      const collar=box(body,polo?dark:linen,.072*s,1.535,.135,.087,.132,.026);
      collar.rotation.set(-.34,.31*s,-s*.56);
      if(ronny||manni){
        seam(body,ink,.006,[.109*s,1.578,.063],[.071*s,1.435,.172],[0,1.277,.174]);
      }
    }
    for(let i=0;i<3;i++)oval(body,linen,0,1.495-i*.052,.176,.009,.009,.006);
    if(ronny||manni){
      box(body,brass,0,1.244,.185,.049,.062,.025).rotation.z=.22;
      box(body,ink,0,1.252,.199,.026,.008,.003);
    }
  }
  if(name==='Schima'||name==='Lars'){
    oval(body,dark,0,1.458,-.151,.214,.165,.099);
    for(const s of sides)seam(body,linen,.006,[.06*s,1.591,.101],[.086*s,1.49,.145],[.067*s,1.32,.174]);
  }
  if(sport){
    for(const side of sides)seam(body,linen,.015,[.14*side,1.585,.049],[.207*side,1.413,.103],[.18*side,1.17,.085],[.19*side,.954,.092]);
    box(body,linen,0,1.36,.174,.144,.082,.009);
    for(const s of sides)box(body,dark,.023*s,1.36,.181,.019,.055,.006).rotation.z=-.2;
  }else{
    const patch=group(-.121,1.384,.154);patch.rotation.y=-.36;
    patch.userData.rigid=true;body.add(patch);
    box(patch,dark,0,0,0,.093,.092,.012);
    box(patch,light,0,.041,.008,.098,.015,.01);
    oval(patch,linen,0,.019,.008,.009,.009,.007);
  }

  for(const s of sides){
    const arm=group(s*chest,1.49,0),leg=group(s*.118,.932,0),knee=group(0,-.441,0);
    arm.rotation.z=s*.102;
    shape(arm,skin,[[-.56,.048,.048,.047],[-.47,.055,.059,.022],[-.38,.074,.071,.009],
      [-.309,.065,.067],[-.24,.076,.073],[-.118,.084,.085],[.036,.075,.075]]);
    const cuff=name==='Uli'?-.045:-.207;
    shape(arm,shirt,[[cuff,.092,.098],[cuff+.04,.099,.098],[-.008,.105,.114],[.056,.08,.094],[.09,.035,.042]]);
    shape(arm,sport||polo?linen:dark,[[cuff-.005,.094,.1],[cuff+.022,.099,.101]]);
    if(s<0||sport){
      shape(arm,sport?linen:ink,[[-.536,.055,.055,.04],[-.497,.057,.058,.032]]);
      if(!sport)oval(arm,brass,-.055,-.517,.042,.008,.03,.03);
    }
    oval(arm,skin,0,-.59,.058,.048,.074,.061);
    for(let i=0;i<4;i++)oval(arm,skin,0,-.637+.009*Math.abs(2-i),.022+.024*i,.038,.045,.016);
    oval(arm,skin,-s*.032,-.595,.1,.029,.045,.028).rotation.z=.39*s;
    // The hem overlaps the knee pivot, so a bent leg never opens a gap.
    shape(leg,trousers,[[-.394,.102,.107],[-.315,.112,.116],[-.171,.116,.131],[-.037,.123,.14],[.052,.102,.109]]);
    shape(leg,tint(trousers,linen,.13),[[-.397,.107,.113],[-.359,.111,.117]]);
    if(!female){
      box(leg,tint(trousers,ink,.34),s*.109,-.234,.014,.028,.129,.143);
      box(leg,tint(trousers,linen,.095),s*.122,-.192,.015,.022,.038,.144);
    }
    shape(knee,skin,[[-.363,.062,.061],[-.239,.061,.061,-.008],[-.126,.081,.087,-.014],
      [-.081,.076,.079,-.009],[.002,.081,.087,.01],[.065,.086,.093,.003],[.107,.087,.092]]);

    shape(knee,linen,[[-.389,.074,.077],[-.297,.067,.067],[-.256,.07,.07]]);
    shape(knee,dark,[[-.287,.071,.071],[-.276,.071,.071]]);
    shape(knee,linen,[[-.491,.095,.154,.047],[-.474,.102,.163,.047],[-.45,.101,.162,.047]],14);
    shape(knee,ink,[[-.45,.102,.16,.047],[-.421,.101,.153,.045],[-.397,.093,.135,.037],
      [-.366,.089,.092,.003],[-.331,.079,.081]],14);
    for(let i=0;i<3;i++)box(knee,linen,0,-.355-.013*i,.092+.027*i,.102,.008,.012);
    box(knee,shirt,s*.093,-.412,.041,.011,.029,.096).rotation.x=.31;
    arms.push(arm);legs.push(leg);knees.push(knee);
  }

  if(plain||name==='André'){
    const bag=group(0,1.253,-.199);
    bag.userData.rigid=true;body.add(bag);
    shape(bag,0x245058,[[-.26,.158,.095],[-.231,.219,.134],[.161,.219,.134],[.239,.181,.124],[.266,.136,.096]],16);
    oval(bag,0x467c79,0,.139,-.086,.216,.113,.091);
    oval(bag,0x163c41,0,-.121,-.089,.175,.1,.088);
    seam(bag,brass,.006,[-.135,-.084,-.139],[0,-.075,-.168],[.135,-.084,-.139]);
    box(bag,linen,0,.132,-.181,.065,.065,.012).rotation.z=Math.PI/4;
    box(bag,0x9a572d,0,.132,-.19,.042,.042,.012).rotation.z=Math.PI/4;
    for(const s of sides){
      seam(body,0x67402a,.031,[s*.164,1.4,-.157],[s*.17,1.564,-.035],[s*.16,1.539,.098],[s*.15,1.386,.145],[s*.195,1.157,.092],[s*.21,1.137,-.104]);
      box(body,brass,s*.154,1.328,.167,.061,.032,.016);
      box(bag,0x814729,s*.13,.046,-.158,.032,.152,.022);
      box(bag,brass,s*.13,.02,-.173,.05,.043,.018);
    }
    const roll=part(bag,new THREE.CylinderGeometry(.076,.076,.48,14),0xbb6a3d,0,.275,-.017);
    roll.rotation.z=Math.PI/2;
    for(const s of sides)part(bag,new THREE.CylinderGeometry(.08,.08,.032,14),0x4b3225,s*.139,.275,-.017).rotation.z=Math.PI/2;
  }

  if(animated){
    for(const joint of [body,head,eyes,...arms,...legs,...knees])batchScenery(joint,true);
  }
  head.add(eyes);body.add(head);
  legs.forEach((leg,i)=>leg.add(knees[i]));
  root.add(body,...arms,...legs);
  if(animated){
    root.userData={arms,legs,body,head,eyes,knees,phase:(name.charCodeAt(0)||0)*.71};
  }else{
    for(const joint of root.children)joint.userData.rigid=true;
    batchScenery(root,true);
  }
  const height=gundula?.81:name==='André'?.905:ronny?.89:female?.835:.86;
  root.scale.setScalar(height);
  return root;
}

export function animateFace(model:THREE.Group,time:number){
  const {head,eyes,phase}=model.userData;
  const t=time+phase;
  head.rotation.set(.035*Math.sin(t*2.7),.085*Math.sin(t*1.14),.027*Math.sin(t*1.71));
  eyes.scale.y=time===0?1:Math.max(.06,Math.min(1,Math.abs((t%3.73)-1.4)*14));
}
