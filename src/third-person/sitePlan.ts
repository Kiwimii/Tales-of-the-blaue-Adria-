// North is up. The overview fixes the shoreline and road bends. The pitch
// sketch is aligned to the reception, WC block and the western loop.
// These are game coordinates, not surveyed parcel boundaries.
export interface PlanPoint { x: number; y: number }
export interface Placement extends PlanPoint { width: number; height: number }
type Pair = [number, number];
type Surface = 'asphalt' | 'gravel' | 'sand';
const unit = 4.5;
const p = (x:number,y:number):PlanPoint => ({x:(x-420)*unit,y:(y-300)*unit});
const path = (points:Pair[]) => points.map(([x,y])=>p(x,y));
const area = (id:string,fill:number,points:Pair[]) => ({id,fill,points:path(points)});
const rect = (x:number,y:number,w:number,h:number):Placement =>
  ({...p(x-w/2,y-h/2),width:w*unit,height:h*unit});

export const SITE_ID = 'blaue-adria-weiherstrasse-1';
export const AERIAL_SITE_POLYGONS = [
  area('camping',0x85a961,[[641,377],[823,392],[832,331],[931,338],[907,559],[614,654],[596,521]]),
  area('arrival-apron',0xa8a591,[[838,338],[929,343],[924,402],[832,396]]),
  area('beach',0xe8c987,[[495,388],[532,390],[539,423],[595,458],[561,541],[548,596],
    [548,650],[492,685],[463,661],[477,618],[457,573],[420,565],[420,536],[482,490]]),
  area('taucherplatz',0x86b971,[[598,522],[616,464],[650,469],[633,539],[628,596],[615,646]]),
  area('grosse-zeltwiese',0x97ba63,[[659,486],[803,499],[801,539],[752,571],[683,590],[640,591]]),
  area('kleine-wiese',0xa0b970,[[662,469],[682,417],[703,413],[769,426],[759,472]]),
  area('ranch',0xb6b46a,[[824,494],[887,501],[883,553],[821,568]]),
  area('hotel-garden',0x709a53,[[493,302],[633,300],[633,374],[602,453],[550,418],[516,366]]),
];
export const AERIAL_WATER_POLYGONS = [
  area('main-lake',0x216c80,[[420,300],[483,300],[481,374],[494,398],[482,490],[457,511],[420,537]]),
  area('south-bay',0x27758a,[[420,567],[456,574],[477,619],[460,661],[429,670],[420,679]]),
  area('jaegerweiher',0x275f72,[[562,700],[639,669],[912,579],[997.78,553],[997.78,700]]),
];
export const BEACH_GATE = p(607,494);
export const GATE = p(826,438);
export const GATE_WIDTH = 9*unit;
export const ARRIVAL_CAR_POSITION = p(887,362);
export const SPAWN = p(875,365);
export const TAUCHER_CAR_POSITION = p(620,517.6);
export const CAMP_RETURN = p(620,531);
export const FRIEND_CAMP_CENTER = p(617,562);

// Each polyline is shared by the ground texture and both map scales.
function road(surface:Surface,width:number,...points:Pair[]) {
  return {surface,width:width*unit,points:path(points)};
}
export const ROUTES = [
  road('asphalt',9,[955,300],[943,350],[918,558]),
  road('asphalt',9,[548,690],[614,665],[916,568],[998,543]),
  road('asphalt',8,[943,350],[843,347],[834,395],[826,438]),
  road('gravel',5,[834,394],[904,398]),
  road('gravel',5,[826,434],[904,440]),
  road('gravel',6,[826,438],[816,493],[808,542],[786,558],[756,576],[715,590],
    [682,598],[640,599],[631,595],[631,576],[636,543],[645,502],[652,476],
    [666,438],[678,415],[685,409],[700,406],[728,411],[774,422],[812,437],[826,438]),
  road('gravel',5,[652,476],[711,478],[764,482],[816,493]),
  road('gravel',4,[816,493],[870,497],[894,499],[902,440],[912,399]),
  road('sand',4,[645,502],[607,494],[565,494],[530,518],[512,546],[420,550]),
  road('sand',3,[565,494],[553,548],[559,600],[568,648],[567,681]),
  road('sand',3,[646,501],[628,512],[627,532],[632,550],[631,576]),
  road('sand',3,[770,483],[775,453],[802,456]),
  road('sand',2.5,[691,479],[687,512],[712,534]),
  road('gravel',4,[668,434],[689,447],[736,449]),
  road('gravel',4,[814,510],[845,516],[854,548]),
];

// The reception yard is closed on all sides except for the movable gate.
// Endpoints also define the exact collision segments, including diagonal runs.
function fence(id:string,...points:Pair[]) {
  const vertices=path(points);
  return vertices.slice(1).map((b,i)=>({id:id+'-'+i,a:vertices[i],b}));
}
export const AERIAL_FENCE_SEGMENTS = [
  ...fence('arrival-west',[821.5,438],[816,432],[830,328],[935,335],[934,345]),
  ...fence('arrival-east',[933,355],[924,444],[830.5,438]),
  ...fence('driveway',[934,345],[933,355]),
  ...fence('strand-nord',[609,488],[641,377],[821,392]),
  ...fence('strand-sued',[605,500],[596,521],[614,654],[907,559],[919,444]),
];

const pitches:Record<string,Placement>={};
// Pitch numbers that are legible in the detail drawing. Keep vehicle sizes
// independent of plot boundaries so that the loop stays clear.
export const PITCHES: {number:number; center:PlanPoint}[] = [];
function pitch(number:number,x:number,y:number) {
  PITCHES.push({number,center:p(x,y)});
  if (![18,21,24,29,33,37,42].includes(number)) pitches['camper-'+number]=rect(x,y,13,7.5);
}
for (const [i,n] of [25,24,23,22,21,20,19,18].entries()) pitch(n,648+i*19,612-Math.max(0,i-2)**1.5*2.7);
for (const [i,n] of [17,16,15,14].entries()) pitch(n,823+18*i,573-i*6);
for (const [n,x,y] of [[26,675,463],[27,710,462],[28,715,434],[29,701,421],
  [30,694,435],[31,680,434],[32,744,423],[33,744,437],[34,744,460],
  [35,844,510],[36,879,515],[37,858,543],[38,878,536],[39,862,454],
  [40,868,470],[41,888,472],[42,845,483],[43,877,485]]) pitch(n,x,y);

export const OBJECT_PLACEMENTS:Record<string,Placement> = {
  ...pitches,
  reception:rect(852,417,20,14), 'arrival-sign':rect(912,358,10,2),
  'arrival-lantern-1':rect(840,357,2,2), 'arrival-lantern-2':rect(839,431,2,2),
  'parking-tree':rect(917,380,14,14), 'arrival-flowerbed':rect(865,417,5,12),
  'hotel-darstein':rect(566,328,40,47), 'hotel-wing':rect(556,357,17,17),
  'beach-kiosk':rect(574,637,17,27), 'beach-bench':rect(538,615,8,2),
  'beach-table':rect(536,623,9,4), 'beach-sign':rect(575,480,9,2),
  'beach-rock-1':rect(490,485,6,6), 'beach-rock-2':rect(457,519,5,4),
  'beach-tree-1':rect(538,463,20,18), 'beach-tree-2':rect(546,568,15,14),
  'beach-tree-3':rect(493,633,19,19), 'beach-tree-4':rect(567,586,14,17),
  'beach-tree-5':rect(495,583,16,15), 'beach-tree-6':rect(525,413,16,17),
  sanitary:rect(785,462,13,23), 'sanitary-east':rect(804,463,12,23),
  'supply-sign':rect(823,515,8,2), 'waste-hedge':rect(780,570,21,2.4),
  'north-sign':rect(708,391,10,2), 'north-tree-1':rect(656,402,15,15),
  'north-tree-2':rect(738,394,19,20), 'north-tree-3':rect(793,404,17,16),
  'north-tree-4':rect(614,459,15,15), 'north-tree-5':rect(766,438,11,11),
  'central-sign':rect(618,505,11,2),
  'tent-hedge-west':rect(615,539,26,2), 'tent-hedge-east':rect(612,585,15,2),
  'home-tent':rect(609,551,13,11), 'tent-andre':rect(623,551,13,11),
  'tent-rene':rect(628,565,11,11), 'tent-lars':rect(620,578,12,10),
  'tent-danny':rect(607,576,11,10), 'central-table':rect(606,565,7,3),
  'central-lantern':rect(607,559,2,2), 'central-tree':rect(619,603,14,14),
  'central-bench':rect(642,580,8,2),
  'meadow-hedge-west':rect(692,489,65,2.5), 'meadow-hedge-east':rect(778,495,50,2.5),
  'meadow-tree-1':rect(667,508,15,15), 'meadow-tree-2':rect(735,553,17,16),
  'meadow-tree-3':rect(700,569,18,18), 'meadow-tree-4':rect(665,572,14,14),
  'meadow-tree-5':rect(797,522,14,14), 'meadow-tree-6':rect(723,517,13,13),
  'festival-table-1':rect(748,531,13,4), 'festival-table-2':rect(771,536,11,5),
  'festival-bench':rect(771,542,11,2), party:rect(768,514,20,13),
  'festival-sign':rect(701,498,12,2), 'festival-lantern':rect(756,534,2,2),
  'ranch-hedge':rect(856,520,46,2), 'ranch-tree':rect(866,528,12,12),
  'ranch-table':rect(841,540,11,5), 'ranch-sign':rect(833,528,10,2),
  'row-hedge-1':rect(687,450,31,2), 'row-hedge-2':rect(732,446,34,2),
  'row-hedge-3':rect(881,463,38,2), 'row-hedge-4':rect(866,550,43,2),
  'row-hedge-5':rect(691,619,56,2), 'row-hedge-6':rect(867,504,54,2),
};
// Tree belts flank Weiherstraße, the eastern approach and the hotel garden.
const borders:Pair[]=[
  [589,388],[604,403],[577,375],[618,363],[626,401],[610,431],[590,455],
  [580,513],[575,546],[589,561],[590,594],[594,622],[653,369],[683,372],
  [715,368],[753,373],[789,377],[806,359],[809,323],[535,325],[516,357],
  [541,596],[510,662],[501,449],[517,437],[560,451],[604,514],
];
for(let i=0;i<20;i++) borders.push([622+i*14.5,656-i*4.68]);
for(let i=0;i<14;i++) borders.push([964-i*2.35,363+i*14]);
for(const [i,[x,y]] of borders.entries()){
  const d=13+(i*13)%11;
  OBJECT_PLACEMENTS['border-tree-'+i]=rect(x,y,d,d);
}

export const NPC_PLACEMENTS:Record<string,PlanPoint> = {
  gundula:p(835,430), uli:p(841,430), olli:p(829,432), manni:p(797,477), ronny:p(761,466),
  andre:p(623,557), rene:p(627,559), lars:p(618,571), danny:p(609,570),
  gregor:p(688,542), masl:p(769,531), felix:p(547,638), schubert:p(842,534),
  schima:p(484,546), susi:p(740,531), jule:p(520,508), kira:p(672,416),
};
export const LANDMARK_PLACEMENTS = {
  campfire:FRIEND_CAMP_CENTER, meadowFire:p(712,534), 'notice-board':p(870,426),
  homeTent:p(610,556), sanitary:p(786,477), hedge:p(610,542),
  flipCup:p(609,562), beerPong:p(748,535), flunkyball:p(510,568),
};
export const ARRIVAL_STORY_PLACEMENTS = {
  trunk:p(887,372), reservationBoard:LANDMARK_PLACEMENTS['notice-board'],
  gundula:NPC_PLACEMENTS.gundula, uli:NPC_PLACEMENTS.uli, gateDebate:GATE,
  taucherplatz:p(626,520), powerBox:p(629,529), drinks:p(614,524),
  tents:p(620,526), cable:p(625,526), firstBeer:p(615,532),
};

const labels: [string,number,number,boolean?][] = [
  ['Blaue Adria',468,360,true],['Jägerweiher',831,654,true],['Strand',523,535],
  ['Hotel Darstein',574,336],['Kiosk',558,656],['Taucherplatz',624,594],
  ['Große Zeltwiese',719,554],['Kleine Wiese',710,438],['Sanitär',796,453],
  ['Ranchplatz',859,531],['Rezeption',874,409],['Parkplatz',869,336],
  ['Strandtor',581,477],['Weiherstraße',732,638],
];
export const MAP_LABELS=labels.map(([text,x,y,water])=>({text,point:p(x,y),water}));
