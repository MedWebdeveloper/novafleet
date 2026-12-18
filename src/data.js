export const initialVehicles = [
 {id:'NF-001',name:'Ford Transit',type:'Cargo van',driver:'Jordan Miller',status:'Active',lat:42.9849,lng:-81.2452,location:'Downtown London',speed:42,fuel:76,odo:48210,color:'#713de3',plate:'DEMO 001',last:'Just now',trips:8,distance:124},
 {id:'NF-002',name:'Chevrolet Express',type:'Cargo van',driver:'Taylor Chen',status:'Active',lat:43.0100,lng:-81.2620,location:'North London',speed:35,fuel:62,odo:36182,color:'#713de3',plate:'DEMO 002',last:'2 min ago',trips:6,distance:93},
 {id:'NF-003',name:'Toyota RAV4',type:'SUV',driver:'Alex Morgan',status:'Parked',lat:42.9601,lng:-81.2520,location:'South London',speed:0,fuel:88,odo:29420,color:'#718096',plate:'DEMO 003',last:'8 min ago',trips:3,distance:38},
 {id:'NF-004',name:'Ram ProMaster',type:'Delivery van',driver:'Casey Patel',status:'Active',lat:42.9872,lng:-81.1848,location:'East London',speed:51,fuel:54,odo:57231,color:'#713de3',plate:'DEMO 004',last:'Just now',trips:9,distance:146},
 {id:'NF-005',name:'Ford F-150',type:'Pickup',driver:'Jamie Brooks',status:'Maintenance',lat:42.9537,lng:-81.1965,location:'Industrial district',speed:0,fuel:32,odo:81304,color:'#e29b38',plate:'DEMO 005',last:'25 min ago',trips:0,distance:0},
 {id:'NF-006',name:'Mercedes Sprinter',type:'Cargo van',driver:'Avery Wilson',status:'Active',lat:42.9783,lng:-81.2868,location:'West London',speed:28,fuel:71,odo:40128,color:'#713de3',plate:'DEMO 006',last:'4 min ago',trips:5,distance:78},
 {id:'NF-007',name:'Honda CR-V',type:'SUV',driver:'Sam Rivera',status:'Parked',lat:43.0210,lng:-81.2050,location:'Northeast London',speed:0,fuel:95,odo:22180,color:'#718096',plate:'DEMO 007',last:'12 min ago',trips:2,distance:22},
 {id:'NF-008',name:'Nissan NV200',type:'Compact van',driver:'Riley Scott',status:'Active',lat:42.9453,lng:-81.2691,location:'Southwest London',speed:36,fuel:47,odo:63159,color:'#713de3',plate:'DEMO 008',last:'3 min ago',trips:7,distance:104}
];
export const statusColors={Active:'#713de3',Parked:'#64748b',Maintenance:'#d97706'};
export const initialEvents=[
 {id:1,vehicle:'NF-001',title:'Ford Transit started a trip',description:'Downtown London · Jordan Miller',time:'9:42 AM',status:'Active'},
 {id:2,vehicle:'NF-003',title:'Toyota RAV4 parked',description:'South London · Alex Morgan',time:'9:36 AM',status:'Parked'},
 {id:3,vehicle:'NF-005',title:'Ford F-150 marked for maintenance',description:'Industrial district · Jamie Brooks',time:'9:17 AM',status:'Maintenance'},
 {id:4,vehicle:'NF-004',title:'Ram ProMaster started a trip',description:'East London · Casey Patel',time:'9:08 AM',status:'Active'},
 {id:5,vehicle:'NF-007',title:'Honda CR-V completed a trip',description:'Northeast London · Sam Rivera',time:'8:52 AM',status:'Parked'}
];
export const history = [
 {id:'TR-1042',vehicle:'NF-001',from:'West London',to:'Downtown London',depart:'08:10',arrive:'08:42',distance:11.8,duration:32},
 {id:'TR-1041',vehicle:'NF-002',from:'Downtown London',to:'North London',depart:'08:15',arrive:'08:36',distance:9.4,duration:21},
 {id:'TR-1040',vehicle:'NF-003',from:'Downtown London',to:'South London',depart:'07:55',arrive:'08:18',distance:8.2,duration:23},
 {id:'TR-1039',vehicle:'NF-004',from:'North London',to:'East London',depart:'07:25',arrive:'08:05',distance:16.5,duration:40},
 {id:'TR-1038',vehicle:'NF-007',from:'East London',to:'Northeast London',depart:'07:18',arrive:'07:42',distance:7.1,duration:24},
 {id:'TR-1037',vehicle:'NF-006',from:'South London',to:'West London',depart:'06:58',arrive:'07:31',distance:12.3,duration:33},
 {id:'TR-1036',vehicle:'NF-008',from:'Downtown London',to:'Southwest London',depart:'06:42',arrive:'07:16',distance:13.7,duration:34}
];
export const formatNumber=n=>new Intl.NumberFormat('en-CA').format(n);
export function filterVehicles(vehicles,query,status){const q=query.trim().toLowerCase();return vehicles.filter(v=>(status==='All'||v.status===status)&&(!q||[v.name,v.id,v.driver,v.location,v.plate,v.type].join(' ').toLowerCase().includes(q)))}
export function fleetStats(vehicles){return {total:vehicles.length,active:vehicles.filter(v=>v.status==='Active').length,parked:vehicles.filter(v=>v.status==='Parked').length,maintenance:vehicles.filter(v=>v.status==='Maintenance').length,distance:vehicles.reduce((s,v)=>s+v.distance,0),trips:vehicles.reduce((s,v)=>s+v.trips,0),fuel:vehicles.length?Math.round(vehicles.reduce((s,v)=>s+v.fuel,0)/vehicles.length):0}}
