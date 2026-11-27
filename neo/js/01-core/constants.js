/* neo — constants and seed vocabulary (no dependencies) */
const APP_VERSION='0.9.0';            // one version label: header, storage key, file name
const KEY_DB='neo_v09_db', KEY_OLD='neo_v05';
const ADMIN_ID=1000, DIRECTOR_ID=999;
const DEPTS=[['HR',15,'09:00','17:00'],['Finance',35,'09:00','17:00'],['Credentialing',40,'08:00','16:00'],['CRM',45,'09:00','17:00'],['RCM',60,'08:00','16:00'],['Operations',55,'09:00','17:00'],['IT',30,'10:00','18:00']];
const FIRST=['Omar','Mariam','Youssef','Nour','Karim','Salma','Ahmed','Hana','Mostafa','Laila','Ali','Farida','Hossam','Yasmin','Tamer','Reem','Mahmoud','Dina','Sherif','Aya','Khaled','Rana','Amr','Nada','Bassem','Malak','Hazem','Menna','Ziad','Habiba','Islam','Shahd','Walid','Jana','Adham','Rawan','Seif','Mai','Fady','Noha'];
const LAST=['Hassan','Adel','Samir','El-Sayed','Fathy','Mostafa','Tarek','Ibrahim','Nabil','Gamal','Mahmoud','Ashraf','Reda','Khaled','Said','Hamdy','Ezz','Wael','Magdy','Saber','Fouad','Hesham','Zaki','Sherif','Lotfy','Osama','Kamal','Farouk','Mansour','Ragab'];
const PCLS={green:'g',blue:'b',black:'k',red:'r',excused:'x'};
const NICON={dispute:'⚖️',recognition:'🎉',rating:'⭐',rankUp:'📈',rankDown:'📉',black:'⚫',request:'📝',decision:'✅',task:'📋',point:'🟢'};
const DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DEFAULT_RULES={earlyMin:10,graceMin:5,leaveMin:10,minBreak:30,redConv:3,greensToClear:3,stdHours:8,wG:3,wB:1,wK:5,wT:4,wTo:5,wTl:2,wR:4,aEarlyMin:45,aEarlyCount:3,aLateCount:4,aWeekday:3,aRedCount:3,aRecogConc:3,aRankDrop:60};
