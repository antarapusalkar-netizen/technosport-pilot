// Store counts and store names read from https://www.technosport.in/store and its city pages on 11 Dec 2026.
// Map positions: technosport.in store coordinates where available, otherwise OpenStreetMap (Nominatim), read 11 Dec 2026.
// This is store density only, NOT sales.

export type StoreCity = {
  slug: string;
  name: string;
  state: string;
  ebo: number;
  tx: number;
  eboStores: string[];
  txStores: string[];
  lat: number;
  lng: number;
  locSource: string;
  note?: string;
};

export const STORE_READ_DATE = "11 Dec 2026";
export const STORE_SOURCE = "technosport.in/store, read 11 Dec 2026";

export const STORE_CITIES: StoreCity[] = [
 {
  "slug": "adilabad",
  "name": "Adilabad",
  "state": "Telangana",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Adilabad"
  ],
  "lat": 19.6759,
  "lng": 78.534,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "ahmedabad",
  "name": "Ahmedabad",
  "state": "Gujarat",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Gota"
  ],
  "txStores": [],
  "lat": 23.0998,
  "lng": 72.5484,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "anantapur",
  "name": "Anantapur",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Rahamat Nagar"
  ],
  "txStores": [],
  "lat": 14.6809,
  "lng": 77.5941,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "asansol",
  "name": "Asansol",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Sentram Mall"
  ],
  "txStores": [],
  "lat": 23.7037,
  "lng": 86.945,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "aurangabad",
  "name": "Aurangabad",
  "state": "Maharashtra",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Prozone Mall"
  ],
  "txStores": [],
  "lat": 19.873,
  "lng": 75.3765,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "ballari",
  "name": "Ballari",
  "state": "Karnataka",
  "ebo": 1,
  "tx": 1,
  "eboStores": [
   "Sanjay Gandhi Nagar"
  ],
  "txStores": [
   "Ballari"
  ],
  "lat": 15.1453,
  "lng": 76.8952,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "belagavi",
  "name": "Belagavi",
  "state": "Karnataka",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Nehru Nagar"
  ],
  "txStores": [],
  "lat": 15.8751,
  "lng": 74.513,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bengaluru",
  "name": "Bengaluru",
  "state": "Karnataka",
  "ebo": 7,
  "tx": 2,
  "eboStores": [
   "Attibele",
   "Chikkajala",
   "Divinity Mall",
   "Doddaballapur",
   "HSR Layout",
   "Mysore Road",
   "Sarjapura"
  ],
  "txStores": [
   "Hesaraghatta Road",
   "TC Palya Road"
  ],
  "lat": 12.9708,
  "lng": 77.6277,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "berhampur",
  "name": "Berhampur",
  "state": "Odisha",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Gandhi Nagar"
  ],
  "txStores": [],
  "lat": 19.3095,
  "lng": 84.788,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bhagalpur",
  "name": "Bhagalpur",
  "state": "Bihar",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Kotwali Chowk"
  ],
  "txStores": [],
  "lat": 25.2428,
  "lng": 86.9731,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bhawanipatna",
  "name": "Bhawanipatna",
  "state": "Odisha",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Bhawanipatna"
  ],
  "lat": 19.9105,
  "lng": 83.1678,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "bhimavaram",
  "name": "Bhimavaram",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Bhimavaram"
  ],
  "lat": 16.5428,
  "lng": 81.5273,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "bhiwandi",
  "name": "Bhiwandi",
  "state": "Maharashtra",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Bhumi World Mall"
  ],
  "txStores": [],
  "lat": 19.265,
  "lng": 73.0724,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bhopal",
  "name": "Bhopal",
  "state": "Madhya Pradesh",
  "ebo": 3,
  "tx": 0,
  "eboStores": [
   "Bansal Plaza",
   "JK Road",
   "Gulmohar"
  ],
  "txStores": [],
  "lat": 23.2247,
  "lng": 77.4461,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bhubaneswar",
  "name": "Bhubaneswar",
  "state": "Odisha",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Laxmi Sagar"
  ],
  "txStores": [],
  "lat": 20.2665,
  "lng": 85.8474,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "bilaspur",
  "name": "Bilaspur",
  "state": "Chhattisgarh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Vyapar Vihar Road"
  ],
  "txStores": [],
  "lat": 22.0759,
  "lng": 82.1693,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "chandannagar",
  "name": "Chandannagar",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Rash Behari Avenue"
  ],
  "txStores": [],
  "lat": 22.8661,
  "lng": 88.3576,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "channapatna",
  "name": "Channapatna",
  "state": "Karnataka",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Channapatna"
  ],
  "lat": 12.6594,
  "lng": 77.2039,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "chennai",
  "name": "Chennai",
  "state": "Tamil Nadu",
  "ebo": 5,
  "tx": 0,
  "eboStores": [
   "Besant Nagar",
   "Mogappair",
   "Neelankarai",
   "Selaiyur",
   "Thoraipakkam"
  ],
  "txStores": [],
  "lat": 12.9795,
  "lng": 80.2148,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "chikkaballapur",
  "name": "Chikkaballapur",
  "state": "Karnataka",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Chikkaballapur"
  ],
  "lat": 13.0994,
  "lng": 77.3887,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "coimbatore",
  "name": "Coimbatore",
  "state": "Tamil Nadu",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "R.S. Puram",
   "Mettupalayam"
  ],
  "txStores": [],
  "lat": 11.1662,
  "lng": 76.9302,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "davanagere",
  "name": "Davanagere",
  "state": "Karnataka",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Davangere"
  ],
  "lat": 14.2559,
  "lng": 75.8303,
  "locSource": "OpenStreetMap",
  "note": "Spelled Davanagere here and Davangere for the Exclusive store; listed separately on technosport.in"
 },
 {
  "slug": "davangere",
  "name": "Davangere",
  "state": "Karnataka",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "4th Main Road"
  ],
  "txStores": [],
  "lat": 14.4703,
  "lng": 75.9216,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "dharmapuri",
  "name": "Dharmapuri",
  "state": "Tamil Nadu",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Salem Main Road"
  ],
  "txStores": [],
  "lat": 12.1167,
  "lng": 78.1559,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "dindigul",
  "name": "Dindigul",
  "state": "Tamil Nadu",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "80 Feet Road"
  ],
  "txStores": [],
  "lat": 10.3778,
  "lng": 77.9692,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "durg",
  "name": "Durg",
  "state": "Chhattisgarh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Durg"
  ],
  "lat": 21.1983,
  "lng": 81.4008,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "durgapur",
  "name": "Durgapur",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Junction Mall"
  ],
  "txStores": [],
  "lat": 23.5391,
  "lng": 87.2911,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "erode",
  "name": "Erode",
  "state": "Tamil Nadu",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Perundurai Road",
   "Texvalley Mall"
  ],
  "txStores": [],
  "lat": 11.3433,
  "lng": 77.6303,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "guntur",
  "name": "Guntur",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 1,
  "eboStores": [
   "Lakshmipuram Main Road"
  ],
  "txStores": [
   "Guntur"
  ],
  "lat": 16.3132,
  "lng": 80.4228,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "gurugram",
  "name": "Gurugram",
  "state": "Haryana",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Elan Epic Mall"
  ],
  "txStores": [],
  "lat": 28.4596,
  "lng": 77.0673,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "guwahati",
  "name": "Guwahati",
  "state": "Assam",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Guwahati"
  ],
  "lat": 26.1806,
  "lng": 91.7539,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "gwalior",
  "name": "Gwalior",
  "state": "Madhya Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Jhansi Road"
  ],
  "txStores": [],
  "lat": 26.1993,
  "lng": 78.177,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "hassan",
  "name": "Hassan",
  "state": "Karnataka",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "BM Road"
  ],
  "txStores": [],
  "lat": 13.0015,
  "lng": 76.0985,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "hosur",
  "name": "Hosur",
  "state": "Tamil Nadu",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Hosur"
  ],
  "lat": 12.7183,
  "lng": 77.8229,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "hubballi",
  "name": "Hubballi",
  "state": "Karnataka",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Inorbit Mall",
   "Shirur Park"
  ],
  "txStores": [],
  "lat": 15.356,
  "lng": 75.1101,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "hyderabad",
  "name": "Hyderabad",
  "state": "Telangana",
  "ebo": 5,
  "tx": 2,
  "eboStores": [
   "A.S. Rao Nagar",
   "Sabza Colony",
   "Lakeshore Mall",
   "Sarath City Mall",
   "Serilingampally"
  ],
  "txStores": [
   "MG Road",
   "Suchitra"
  ],
  "lat": 17.4555,
  "lng": 78.4182,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "indore",
  "name": "Indore",
  "state": "Madhya Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Phoenix Citadel Mall"
  ],
  "txStores": [],
  "lat": 22.7463,
  "lng": 75.9357,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "jabalpur",
  "name": "Jabalpur",
  "state": "Madhya Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Vijaynagar"
  ],
  "txStores": [],
  "lat": 23.1858,
  "lng": 79.9106,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "jamshedpur",
  "name": "Jamshedpur",
  "state": "Jharkhand",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Bindal Mall"
  ],
  "txStores": [],
  "lat": 22.8285,
  "lng": 86.1779,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "kannuru",
  "name": "Kannuru",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Kannuru"
  ],
  "lat": 16.4907,
  "lng": 80.6786,
  "locSource": "OpenStreetMap (store PIN 520007)"
 },
 {
  "slug": "karimnagar",
  "name": "Karimnagar",
  "state": "Telangana",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "City Centre Mall"
  ],
  "txStores": [],
  "lat": 18.4387,
  "lng": 79.1289,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "khammam",
  "name": "Khammam",
  "state": "Telangana",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Bank Colony"
  ],
  "txStores": [],
  "lat": 17.2465,
  "lng": 80.15,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "kharagpur",
  "name": "Kharagpur",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Malancha Road"
  ],
  "txStores": [],
  "lat": 22.3449,
  "lng": 87.2997,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "kolkata",
  "name": "Kolkata",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Mani Square Mall"
  ],
  "txStores": [],
  "lat": 22.5779,
  "lng": 88.4006,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "krishnanagar",
  "name": "Krishnanagar",
  "state": "West Bengal",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Pandit LK Maitra Road"
  ],
  "txStores": [],
  "lat": 23.4047,
  "lng": 88.491,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "madurai",
  "name": "Madurai",
  "state": "Tamil Nadu",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "CDR Mall"
  ],
  "txStores": [],
  "lat": 9.9279,
  "lng": 78.1431,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "muzaffarpur",
  "name": "Muzaffarpur",
  "state": "Bihar",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Mithanpura"
  ],
  "txStores": [],
  "lat": 26.1103,
  "lng": 85.3958,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "mysore",
  "name": "Mysore",
  "state": "Karnataka",
  "ebo": 2,
  "tx": 1,
  "eboStores": [
   "Nexus Centre City Mall",
   "Kuvempu Nagar"
  ],
  "txStores": [
   "K. G. Koppal"
  ],
  "lat": 12.2972,
  "lng": 76.6465,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "nagarabhavi",
  "name": "Nagarabhavi",
  "state": "Karnataka",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Nagarbhavi"
  ],
  "lat": 12.9512,
  "lng": 77.5191,
  "locSource": "OpenStreetMap",
  "note": "Bengaluru locality, listed as its own city on technosport.in"
 },
 {
  "slug": "namakkal",
  "name": "Namakkal",
  "state": "Tamil Nadu",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Salem Main Road"
  ],
  "txStores": [],
  "lat": 11.2348,
  "lng": 78.1655,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "nandyal",
  "name": "Nandyal",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Srinivasa Nagar"
  ],
  "txStores": [],
  "lat": 15.4834,
  "lng": 78.4843,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "narasaraopet",
  "name": "Narasaraopet",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Narasaraopet"
  ],
  "lat": 16.2389,
  "lng": 80.0473,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "nashik",
  "name": "Nashik",
  "state": "Maharashtra",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Govind Nagar"
  ],
  "txStores": [],
  "lat": 20.0112,
  "lng": 73.7902,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "navsari",
  "name": "Navsari",
  "state": "Gujarat",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Jamalpore-Gandevi Road"
  ],
  "txStores": [],
  "lat": 20.9247,
  "lng": 72.9471,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "nellore",
  "name": "Nellore",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Dargamitta"
  ],
  "txStores": [],
  "lat": 14.4352,
  "lng": 79.9689,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "new-delhi",
  "name": "New Delhi",
  "state": "Delhi",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Jasola Vihar"
  ],
  "txStores": [],
  "lat": 28.5614,
  "lng": 77.2796,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "ongole",
  "name": "Ongole",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Ongole"
  ],
  "lat": 15.5059,
  "lng": 80.0499,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "parvathipuram",
  "name": "Parvathipuram",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Parvathipuram"
  ],
  "lat": 18.7832,
  "lng": 83.4279,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "proddatur",
  "name": "Proddatur",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Proddatur"
  ],
  "lat": 14.7556,
  "lng": 78.5502,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "puducherry",
  "name": "Puducherry",
  "state": "Puducherry",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "MG Road"
  ],
  "txStores": [],
  "lat": 11.9568,
  "lng": 79.8352,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "pune",
  "name": "Pune",
  "state": "Maharashtra",
  "ebo": 6,
  "tx": 2,
  "eboStores": [
   "Hadapsar",
   "Moshi",
   "Pimple Saudagar",
   "Kharadi",
   "Katraj",
   "Wagholi"
  ],
  "txStores": [
   "JM Road",
   "NIBM Road"
  ],
  "lat": 18.5532,
  "lng": 73.9171,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "raipur",
  "name": "Raipur",
  "state": "Chhattisgarh",
  "ebo": 2,
  "tx": 1,
  "eboStores": [
   "Currency Tower",
   "Zora The Mall"
  ],
  "txStores": [
   "Raipur"
  ],
  "lat": 21.2387,
  "lng": 81.6967,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "rajamahendravaram",
  "name": "Rajamahendravaram",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Jawaharlal Nehru Road"
  ],
  "txStores": [],
  "lat": 17.0068,
  "lng": 81.8036,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "ranchi",
  "name": "Ranchi",
  "state": "Jharkhand",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Ratu Road"
  ],
  "txStores": [],
  "lat": 23.3801,
  "lng": 85.3067,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "rourkela",
  "name": "Rourkela",
  "state": "Odisha",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Plutone Mall"
  ],
  "txStores": [],
  "lat": 22.2435,
  "lng": 84.8271,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "saharsa",
  "name": "Saharsa",
  "state": "Bihar",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Saharsa"
  ],
  "lat": 25.8331,
  "lng": 86.6144,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "salem",
  "name": "Salem",
  "state": "Tamil Nadu",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Kondalampatti",
   "Ramakrishna Road"
  ],
  "txStores": [],
  "lat": 11.651,
  "lng": 78.1444,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "siddipet",
  "name": "Siddipet",
  "state": "Telangana",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Siddipet"
  ],
  "lat": 18.0056,
  "lng": 78.8961,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "srikakulam",
  "name": "Srikakulam",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Srikakulam"
  ],
  "lat": 18.2949,
  "lng": 83.8939,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "surat",
  "name": "Surat",
  "state": "Gujarat",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Katargam"
  ],
  "txStores": [],
  "lat": 21.2295,
  "lng": 72.8061,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "thanjavur",
  "name": "Thanjavur",
  "state": "Tamil Nadu",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Thanjavur"
  ],
  "lat": 10.659,
  "lng": 79.2014,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "theni",
  "name": "Theni",
  "state": "Tamil Nadu",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Theni"
  ],
  "lat": 9.8693,
  "lng": 77.4223,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "tiruppur",
  "name": "Tiruppur",
  "state": "Tamil Nadu",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Dollar Zone",
   "Avinashi-Tiruppur Road"
  ],
  "txStores": [],
  "lat": 11.1232,
  "lng": 77.3282,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "udupi",
  "name": "Udupi",
  "state": "Karnataka",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "The Highway Hi-High Street"
  ],
  "txStores": [],
  "lat": 13.319,
  "lng": 74.7395,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vadodara",
  "name": "Vadodara",
  "state": "Gujarat",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Empire Edge",
   "Sama-Savli Road"
  ],
  "txStores": [],
  "lat": 22.3289,
  "lng": 73.169,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vasai-virar",
  "name": "Vasai-Virar",
  "state": "Maharashtra",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "The Capital Mall",
   "Virar West"
  ],
  "txStores": [],
  "lat": 19.446,
  "lng": 72.817,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vellore",
  "name": "Vellore",
  "state": "Tamil Nadu",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Katpadi"
  ],
  "txStores": [],
  "lat": 12.9527,
  "lng": 79.1185,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vijayawada",
  "name": "Vijayawada",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Moghalrajpuram"
  ],
  "txStores": [],
  "lat": 16.5105,
  "lng": 80.6416,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vinukonda",
  "name": "Vinukonda",
  "state": "Andhra Pradesh",
  "ebo": 0,
  "tx": 1,
  "eboStores": [],
  "txStores": [
   "Vinukonda"
  ],
  "lat": 16.0522,
  "lng": 79.7421,
  "locSource": "OpenStreetMap"
 },
 {
  "slug": "visakhapatnam",
  "name": "Visakhapatnam",
  "state": "Andhra Pradesh",
  "ebo": 2,
  "tx": 0,
  "eboStores": [
   "Kurmannapalem",
   "Inorbit Mall"
  ],
  "txStores": [],
  "lat": 17.7161,
  "lng": 83.2301,
  "locSource": "technosport.in store coordinates"
 },
 {
  "slug": "vizianagaram",
  "name": "Vizianagaram",
  "state": "Andhra Pradesh",
  "ebo": 1,
  "tx": 0,
  "eboStores": [
   "Fort Road"
  ],
  "txStores": [],
  "lat": 18.1093,
  "lng": 83.4125,
  "locSource": "technosport.in store coordinates"
 }
];
