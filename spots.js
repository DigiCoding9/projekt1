// Fotospots in Laufreihenfolge. "time" = ungefähre Ankunftszeit ab Start (h:mm).
// "photo": entweder eine Wikimedia-Commons-Datei (file) oder ein englischer Wikipedia-Artikel (wiki), dessen Titelbild geladen wird.
window.SPOTS = [
  {
    id: "victoria",
    photo: { file: "Victoria_Bus_and_Railway_Station.jpg" },
    name: "Victoria Station",
    time: "0:00",
    lat: 51.4952, lng: -0.1441,
    tip: "Start. Die viktorianische Fassade am Vorplatz – mit roten Doppeldeckern im Vordergrund."
  },
  {
    id: "buckingham",
    photo: { file: "Buckingham_Palace_London_Morning_2020_01_(cropped).jpg" },
    name: "Buckingham Palace & Victoria Memorial",
    time: "0:15",
    lat: 51.5018, lng: -0.1406,
    tip: "Vom Victoria Memorial aus Palast und Tor frontal. Wachablösung meist um 11:00 Uhr (Termine vorab prüfen)."
  },
  {
    id: "stjames",
    photo: { file: "St_James's_Park_Lake_–_East_from_the_Blue_Bridge_-_2012-10-06.jpg" },
    name: "St James's Park – Blue Bridge",
    time: "0:40",
    lat: 51.5030, lng: -0.1347,
    tip: "Von der Brücke Richtung Osten: Horse Guards und London Eye über dem See. Pelikane füttern ca. 14:30."
  },
  {
    id: "horseguards",
    photo: { wiki: "Horse_Guards_(building)" },
    name: "Horse Guards Parade",
    time: "1:00",
    lat: 51.5046, lng: -0.1293,
    tip: "Berittene Wachen am Whitehall-Eingang, Paradeplatz mit weiter Perspektive."
  },
  {
    id: "trafalgar",
    photo: { file: "Trafalgar_Square,_London_2_-_Jun_2009.jpg" },
    name: "Trafalgar Square",
    time: "1:15",
    lat: 51.5080, lng: -0.1281,
    tip: "Von den Stufen der National Gallery: Nelson's Column mit Blick die Whitehall hinunter bis Big Ben."
  },
  {
    id: "phonebox",
    photo: { wiki: "Red_telephone_box" },
    name: "Rote Telefonzellen mit Big Ben",
    time: "1:35",
    lat: 51.5009, lng: -0.1272,
    tip: "Great George Street am Parliament Square: der Klassiker – rote Telefonzelle mit Elizabeth Tower dahinter."
  },
  {
    id: "westminster",
    photo: { file: "Palace_of_Westminster_as_seen_from_Westminster_Bridge.jpg" },
    name: "Westminster Bridge – Big Ben & Parliament",
    time: "1:45",
    lat: 51.5008, lng: -0.1219,
    tip: "Von der Brückenmitte oder vom Südufer (St Thomas' Hospital) die gesamte Parlamentsfassade."
  },
  {
    id: "eye",
    photo: { file: "London-Eye-2009.JPG" },
    name: "London Eye",
    time: "1:55",
    lat: 51.5033, lng: -0.1196,
    tip: "Von unten mit Weitwinkel nach oben fotografieren – oder vom Jubilee Gardens Park."
  },
  {
    id: "jubilee",
    photo: { file: "Hungerford_Bridge,_River_Thames,_London,_England.jpg" },
    name: "Golden Jubilee Bridges",
    time: "2:10",
    lat: 51.5068, lng: -0.1205,
    tip: "Blick flussabwärts zur City-Skyline und flussaufwärts zum London Eye."
  },
  {
    id: "southbank",
    photo: { wiki: "Gabriel's_Wharf" },
    name: "South Bank & Gabriel's Wharf",
    time: "2:25",
    lat: 51.5078, lng: -0.1106,
    tip: "Promenade an der Themse: Buchmarkt unter der Waterloo Bridge, Street Art, Flussblick auf St Paul's."
  },
  {
    id: "millennium",
    photo: { wiki: "Millennium_Bridge,_London" },
    name: "Millennium Bridge & Tate Modern",
    time: "2:50",
    lat: 51.5087, lng: -0.0988,
    tip: "Vom Südende mittig auf der Brücke: perfekte Symmetrie mit der Kuppel von St Paul's am Ende."
  },
  {
    id: "stpauls",
    photo: { wiki: "St_Paul's_Cathedral" },
    name: "St Paul's Cathedral",
    time: "3:05",
    lat: 51.5138, lng: -0.0984,
    tip: "Westfassade von der Treppe aus – oder Kuppel-Spiegelung von der Dachterrasse One New Change (gratis)."
  },
  {
    id: "leadenhall",
    photo: { file: "Leadenhall_Market_In_London_-_Feb_2006_rotated.jpg" },
    name: "Leadenhall Market",
    time: "3:25",
    lat: 51.5128, lng: -0.0835,
    tip: "Viktorianische Markthalle in Rot, Creme und Gold – Drehort aus bekannten Fantasy-Filmen."
  },
  {
    id: "tower",
    photo: { wiki: "Tower_of_London" },
    name: "Tower of London",
    time: "3:40",
    lat: 51.5081, lng: -0.0759,
    tip: "Vom Tower Hill aus die Festungsmauern mit The Shard im Hintergrund."
  },
  {
    id: "towerbridge",
    photo: { file: "Tower_Bridge_at_Dawn.jpg" },
    name: "Tower Bridge",
    time: "3:55",
    lat: 51.5055, lng: -0.0754,
    tip: "Ziel! Bestes Foto vom Südufer (Potters Fields Park) oder von der Treppe am St Katharine Docks."
  }
];
