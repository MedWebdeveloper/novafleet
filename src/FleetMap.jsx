import React,{useState,useRef,useEffect,useLayoutEffect} from 'react';
import Icon from './icons';
import {statusColors} from './data';
const city={lat:42.985,lng:-81.235};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export function project(lat,lng,z){const n=256*2**z,s=Math.sin(lat*Math.PI/180);return {x:(lng+180)/360*n,y:(0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n}}
function inverse(x,y,z){const n=256*2**z;return {lng:x/n*360-180,lat:Math.atan(Math.sinh(Math.PI*(1-2*y/n)))*180/Math.PI}}
const roads=[[-81.295,'Wonderland Rd'],[-81.275,'Wharncliffe Rd'],[-81.251,'Richmond St'],[-81.228,'Adelaide St'],[-81.204,'Highbury Ave'],[-81.180,'Clarke Rd']];
const cross=[[43.011,'Fanshawe Park Rd'],[42.997,'Oxford St'],[42.986,'Dundas St'],[42.970,'Baseline Rd'],[42.951,'Commissioners Rd'],[42.935,'Southdale Rd']];
function drawSchematic(ctx,w,h,at,zoom){
 ctx.fillStyle='#ecf0ed';ctx.fillRect(0,0,w,h); 
 // Approximate, stylized geographical context; no navigational accuracy.
 const xy=(lng,lat)=>at(lat,lng);
 const polygon=(pts,color)=>{ctx.beginPath();pts.forEach(([lng,lat],i)=>{const p=xy(lng,lat);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.closePath();ctx.fillStyle=color;ctx.fill()};
 const path=(pts,width,color)=>{ctx.beginPath();pts.forEach(([lng,lat],i)=>{const p=xy(lng,lat);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};
 const parks=[[[-81.296,43.017],[-81.272,43.016],[-81.267,43.003],[-81.285,42.995],[-81.299,43.001]],[[-81.199,43.017],[-81.179,43.014],[-81.173,42.998],[-81.194,42.999]],[[-81.294,42.961],[-81.272,42.961],[-81.269,42.947],[-81.294,42.944]],[[-81.249,42.990],[-81.238,42.993],[-81.235,42.982],[-81.249,42.978]]];
 parks.forEach(p=>polygon(p,'#dcebdc'));
 const river=[[-81.330,42.986],[-81.302,42.992],[-81.283,42.987],[-81.268,42.975],[-81.251,42.985],[-81.241,42.978],[-81.229,42.966],[-81.210,42.975],[-81.193,42.980],[-81.180,42.974],[-81.160,42.979]];
 path(river,Math.max(3,7*2**(zoom-13)),'#a9cddb');
 path([[-81.251,42.985],[-81.252,43.002],[-81.238,43.018],[-81.244,43.033]],Math.max(3,6*2**(zoom-13)),'#a9cddb');
 for(let i=0;i<24;i++){let a=-81.35+i*.0083;path([[a,42.90],[a+.004,42.97],[a-.003,43.07]],1.4,'#fff')}
 for(let i=0;i<26;i++){let a=42.90+i*.0062;path([[-81.36,a],[-81.28,a+.002],[-81.20,a-.001],[-81.14,a]],1.4,'#fff')}
 roads.forEach(([a])=>{path([[a,42.90],[a+.002,42.97],[a,43.07]],5,'#d9dedb');path([[a,42.90],[a+.002,42.97],[a,43.07]],3.8,'#fff')});
 cross.forEach(([a])=>{path([[-81.36,a],[-81.28,a+.002],[-81.20,a-.001],[-81.14,a]],5,'#d9dedb');path([[-81.36,a],[-81.28,a+.002],[-81.20,a-.001],[-81.14,a]],3.8,'#fff')});
 path([[-81.36,42.924],[-81.29,42.932],[-81.22,42.926],[-81.15,42.938]],6,'#e5c898');path([[-81.36,42.924],[-81.29,42.932],[-81.22,42.926],[-81.15,42.938]],3,'#f4e8c9');
 ctx.fillStyle='#75867d';ctx.textAlign='center';ctx.font='600 10px system-ui';cross.forEach(([lat,name])=>{const p=xy(-81.214,lat);ctx.fillText(name,p.x,p.y-5)});roads.forEach(([lng,name])=>{const p=xy(lng,43.001);ctx.save();ctx.translate(p.x-5,p.y);ctx.rotate(-Math.PI/2);ctx.fillText(name,0,0);ctx.restore()});
 const p=xy(-81.244,42.989);ctx.font='700 16px system-ui';ctx.fillStyle='#435a52';ctx.fillText('LONDON',p.x,p.y-15);
 for(const [lng,lat,label] of [[-81.283,43.011,'Masonville'],[-81.268,42.958,'Southcrest'],[-81.198,42.998,'East London'],[-81.277,42.979,'West London'],[-81.212,42.95,'Industrial district']]){const p=xy(lng,lat);ctx.font='11px system-ui';ctx.fillStyle='#6a7b73';ctx.fillText(label,p.x,p.y)}
}
export default function FleetMap({vehicles,selected,onSelect,routeVisible=false,focusKey=0,large=false}){
 const ref=useRef(null),canvas=useRef(null),drag=useRef(null);
 const [size,setSize]=useState({w:700,h:450}),[center,setCenter]=useState(city),[zoom,setZoom]=useState(13),[street,setStreet]=useState(true),[tileFailed,setTileFailed]=useState(false);
 const [dragging,setDragging]=useState(false);
 useLayoutEffect(()=>{if(!ref.current)return;let ro=new ResizeObserver(e=>{const r=e[0].contentRect;setSize({w:r.width,h:r.height})});ro.observe(ref.current);return()=>ro.disconnect()},[]);
 useEffect(()=>{if(focusKey&&selected){setCenter({lat:selected.lat,lng:selected.lng});setZoom(14)}},[focusKey]);
 const {w,h}=size,c=project(center.lat,center.lng,zoom),left=c.x-w/2,top=c.y-h/2;
 const at=(lat,lng)=>{const p=project(lat,lng,zoom);return {x:p.x-left,y:p.y-top}};
 const tiles=[];for(let x=Math.floor(left/256);x<=Math.floor((left+w)/256);x++)for(let y=Math.floor(top/256);y<=Math.floor((top+h)/256);y++){const n=2**zoom;if(y>=0&&y<n)tiles.push({x,y,url:'https://tile.openstreetmap.org/'+zoom+'/'+((x%n+n)%n)+'/'+y+'.png',left:x*256-left,top:y*256-top})}
 useEffect(()=>{let cv=canvas.current;if(!cv)return;const d=Math.min(window.devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;const ctx=cv.getContext('2d');ctx.scale(d,d);drawSchematic(ctx,w,h,at,zoom)},[w,h,center,zoom]);
 function down(e){if(e.target.closest('button,a,.map-note'))return;drag.current={x:e.clientX,y:e.clientY,base:project(center.lat,center.lng,zoom)};e.currentTarget.setPointerCapture(e.pointerId);setDragging(true)}
 function move(e){if(!drag.current)return;const d=drag.current;setCenter(inverse(d.base.x-(e.clientX-d.x),d.base.y-(e.clientY-d.y),zoom))}
 function up(){drag.current=null;setDragging(false)}
 function changeZoom(delta){setZoom(z=>clamp(z+delta,10,17))}
 const route=selected&&routeVisible? [[selected.lat-.009,selected.lng-.014],[selected.lat-.006,selected.lng-.009],[selected.lat-.006,selected.lng-.002],[selected.lat,selected.lng-.002],[selected.lat,selected.lng]].map(([lat,lng])=>at(lat,lng)):null;
 return <div className={'fleet-map '+(large?'map-large':'')+(dragging?' dragging':'')} ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-label="Interactive demonstration vehicle map">
  <canvas ref={canvas} className="map-canvas" aria-hidden="true"/>
  {street&&!tileFailed&&<div className="tile-layer">{tiles.map(t=><img key={t.url} src={t.url} draggable="false" alt="" onError={()=>setTileFailed(true)} style={{left:t.left,top:t.top}}/>)}</div>}
  <div className="map-top"><div className="map-label"><Icon name="pin" size={15}/> London, ON</div><button className="map-label map-layer" onClick={()=>{if(tileFailed){setTileFailed(false);setStreet(true)}else setStreet(s=>!s)}} title="Toggle map layer"><Icon name="layers" size={15}/>{street&&!tileFailed?'Street map':'Demo map'}</button></div>
  {route&&<svg className="route-overlay" viewBox={'0 0 '+w+' '+h} aria-label="Simulated route"><polyline points={route.map(p=>p.x+','+p.y).join(' ')} stroke="#fff" strokeWidth="7" fill="none" strokeLinejoin="round" strokeLinecap="round"/><polyline points={route.map(p=>p.x+','+p.y).join(' ')} stroke="#713de3" strokeWidth="4" strokeDasharray="8 5" fill="none" strokeLinejoin="round" strokeLinecap="round"/></svg>}
  {vehicles.map(v=>{const p=at(v.lat,v.lng);if(p.x < -30||p.x>w+30||p.y < -30||p.y>h+30)return null;return <button key={v.id} title={v.id+' · '+v.name+' · '+v.status} aria-label={'Select '+v.name+' '+v.id} className={'map-marker '+(selected?.id===v.id?'selected':'')} style={{left:p.x,top:p.y,'--marker':statusColors[v.status]}} onClick={()=>onSelect(v.id)}><Icon name="car" size={18}/>{selected?.id===v.id&&<span className="marker-label">{v.id} · {v.name}</span>}</button>})}
  <div className="map-controls"><button onClick={()=>changeZoom(1)} aria-label="Zoom in" disabled={zoom===17}><Icon name="plus" size={18}/></button><button onClick={()=>changeZoom(-1)} aria-label="Zoom out" disabled={zoom===10}><Icon name="minus" size={18}/></button><button onClick={()=>{setZoom(13);setCenter(city)}} aria-label="Reset map view"><Icon name="target" size={18}/></button></div>
  <div className="map-legend">{Object.entries(statusColors).map(([s,color])=><span key={s}><i style={{background:color}}/>{s}</span>)}</div>
  <div className="map-note">{street&&!tileFailed?<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>:'Illustrative map · not for navigation'}</div>
 </div>
}
