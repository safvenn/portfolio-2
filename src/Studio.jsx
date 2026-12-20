import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

export default function Studio({light,motion,sound,phase="settled",introRun=0,onReady}){
 const timeline=useRef({phase,started:performance.now(),introRun})
 useEffect(()=>{timeline.current={phase,started:performance.now(),introRun}},[phase,introRun])
 const host=useRef(),[ready,setReady]=useState(false)
 useEffect(()=>{
  let stopped=false,frame,renderer,observer,environment
  const root=host.current,scene=new THREE.Scene(),parts=[],keys=[]
  const camera=new THREE.OrthographicCamera(-2.6,2.6,1.98,-1.98,.1,40)
  const target=new THREE.Vector3(-.27,1.57,.38)
  const az=-.73,el=.23,d=9.8
  camera.position.set(target.x+Math.sin(az)*Math.cos(el)*d,target.y+Math.sin(el)*d,target.z+Math.cos(az)*Math.cos(el)*d);camera.lookAt(target)
  const mat=(color,metalness=.1,roughness=.5)=>new THREE.MeshStandardMaterial({color,metalness,roughness})
  const figure=mat(light?'#faf8f2':'#868980',0,light?.78:.8),desk=mat(light?'#cbc8bf':'#4b5148',.78,.25),chair=mat(light?'#384b2c':'#c2a15f',light?.24:.64,.19),silver=mat(light?'#d4d1c8':'#5a6056',.87,.22),dark=mat('#20241e'),gold=mat(light?'#6e7b4e':'#d5b26e',.4,.3)
  function add(geo,material,pos=[0,0,0]){const mesh=new THREE.Mesh(geo,material);mesh.position.set(...pos);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);parts.push(mesh);return mesh}
  function box(pos,size,material,r=.025){return add(new RoundedBoxGeometry(...size,3,r),material,pos)}
  const abort=new AbortController()
  async function start(){
   try{
    renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace
    root.appendChild(renderer.domElement)
    const room=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer)
    environment=pmrem.fromScene(room,.08);scene.environment=environment.texture;scene.environmentIntensity=.8;room.dispose();pmrem.dispose()
    scene.add(new THREE.HemisphereLight('#ffffff','#c5c3ba',1.5))
    const key=new THREE.DirectionalLight('#fffdf5',2.5);key.position.set(-3.8,7,4.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-4;key.shadow.camera.right=4;key.shadow.camera.top=5;key.shadow.camera.bottom=-4;key.shadow.normalBias=.012;key.shadow.bias=-.0001;key.shadow.radius=4;scene.add(key)
    const buffers=await Promise.all(Array.from({length:8},async(_,i)=>{const response=await fetch('/assets/workstation-'+i+'.bin',{signal:abort.signal});if(!response.ok)throw Error('Model unavailable');return new Uint8Array(await response.arrayBuffer())}))
    const bytes=new Uint8Array(buffers.reduce((n,b)=>n+b.length,0));let cursor=0
    buffers.forEach(b=>{bytes.set(b,cursor);cursor+=b.length})
    const buffer=bytes.buffer,v=new DataView(buffer)
    if(new TextDecoder().decode(buffer.slice(0,4))!=='EKV3'||v.getUint32(4,true)!==1||v.getUint32(8,true)!==3)throw Error('Invalid model')
    for(let i=0;i<3;i++){const at=16+i*16,n=v.getUint32(at,true),count=v.getUint32(at+4,true),offset=v.getUint32(at+8,true),indices=v.getUint32(at+12,true),geo=new THREE.BufferGeometry()
     geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(buffer,offset,n*3),3));geo.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(buffer,offset+n*12,n*3),3));geo.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer,indices,count),1));add(geo,[figure,desk,chair][i])
    }
    const pedestal=[[0,.025],[.26,.025],[.36,.035],[.4,.062],[.402,.078],[.39,.11],[.34,.135],[.25,.16],[.16,.19],[.098,.24],[.066,.34],[.057,.52],[.064,.72],[.085,.85],[.12,.96],[.16,1.025],[.16,1.065],[0,1.07]]
    add(new THREE.LatheGeometry(pedestal.map(([r,y])=>new THREE.Vector2(r,y)),96),chair,[.39,0,1.29])
    box([.02,1.67,-.73],[.64,.045,.38],silver)
    box([.02,1.88,-.83],[.14,.43,.13],silver)
    box([.02,2.24,-.84],[1.57,1.08,.115],silver)
    box([.02,2.24,-.773],[1.51,1.02,.035],dark)
    const screen=document.createElement('canvas');screen.width=1024;screen.height=680
    const c=screen.getContext('2d');c.fillStyle=light?'#fcfbf7':'#232721';c.fillRect(0,0,1024,680);c.fillStyle=light?'#171a16':'#f2efe7';c.font='bold 34px sans-serif';c.fillText('Safvan · AI Engineer',90,90);c.font='24px sans-serif';['Hi! Ask about my work.','NexusRAG · Document intelligence','Expense Agent · Approved tool calls','RailCast · Train delay predictions'].forEach((line,i)=>c.fillText(line,90,190+i*65));c.fillStyle=light?'#435634':'#d5b26e';c.fillText('>_ What have you built?',90,570)
    const texture=new THREE.CanvasTexture(screen);texture.colorSpace=THREE.SRGBColorSpace
    add(new THREE.PlaneGeometry(1.44,.954),new THREE.MeshBasicMaterial({map:texture}),[.02,2.24,-.748])
    box([-1.83,.785,.48],[.75,1.23,.91],silver,.1);box([-1.83,.785,.951],[.62,1.08,.018],dark)
    for(let y=0;y<16;y++)for(let x=0;x<8;x++)add(new THREE.SphereGeometry(.012,6,4),silver,[-2.08+x*.07,.3+y*.064,.97])
    const mouse=add(new THREE.SphereGeometry(1,24,16),dark,[1.05,1.705,-.4]);mouse.scale.set(.116,.063,.168)
    const keyboardBase=box([.29,1.68,-.06],[1.42,.09,.48],silver)
    const rows=['ESC 1 2 3 4 5 6 7 8 9 0 DEL'.split(' '),'Q W E R T Y U I O P [ ]'.split(' '),'A S D F G H J K L ; ENTER'.split(' '),'Z X C V B N M , . SHIFT'.split(' ')]
    rows.forEach((row,r)=>row.forEach((label,i)=>{const k=box([-.35+i*.113,1.75,-.22+r*.105],[.1,.055,.09],label==='ESC'||label==='ENTER'?gold:dark,.009);k.userData.label=label;keys.push(k)}))
    keys.push(box([.29,1.75,.2],[.55,.055,.08],gold,.009))
    const floor=add(new THREE.PlaneGeometry(15,15),new THREE.ShadowMaterial({opacity:.16}),[0,.001,0]);floor.rotation.x=-Math.PI/2
    observer=new ResizeObserver(()=>{const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;renderer.setSize(w,h);const half=1.98*Math.max(1,1.28/(w/h));camera.left=-half*w/h;camera.right=half*w/h;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.render(scene,camera)});observer.observe(root)
    if(stopped)return
    setReady(true);onReady?.(true)
    const origins=new Map(parts.map(p=>[p,p.position.clone()]))
    const scales=new Map(parts.map(p=>[p,p.scale.clone()]))
    const finalPosition=camera.position.clone()
    const keyboardTarget=new THREE.Vector3(.29,1.7,-.06)
    const introPosition=new THREE.Vector3(.29,4.8,2.4)
    const ease=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3)
    const render=()=>{
     if(stopped)return
     const state=timeline.current,elapsed=performance.now()-state.started
     const settling=state.phase==='settling'
     const settled=state.phase==='settled'||!motion
     const blend=settled?1:settling?ease(elapsed/1320):0
     camera.position.copy(introPosition).lerp(finalPosition,blend)
     camera.lookAt(keyboardTarget.clone().lerp(target,blend))
     camera.zoom=1.7-.7*blend;camera.updateProjectionMatrix()
     parts.forEach((part,i)=>{
      const isKey=keys.includes(part),keyboard=isKey||part===keyboardBase
      part.visible=keyboard||blend>0
      const origin=origins.get(part)
      if(!keyboard){const enter=settled?1:ease((elapsed-(i%5)*65)/1100);part.position.copy(origin);part.position.y+=(1-enter)*(i<3?1.6:.8);part.scale.copy(scales.get(part)).multiplyScalar(.8+.2*enter)}
      else if(!settled&&!settling){part.position.copy(origin);if(isKey)part.position.y+=Math.max(0,1-ease((elapsed-(i%12)*30)/650))*.45;part.rotation.x=0}
     })
     if(state.phase==='typing'){const k=keys[Math.floor(elapsed/70)%keys.length];k.position.y=1.72}
     else if(settled)keys.forEach(k=>{k.position.y+=(1.75-k.position.y)*.25})
     renderer.render(scene,camera);frame=requestAnimationFrame(render)
    }
    render()
   }catch(error){if(error.name!=='AbortError')console.warn('Studio fallback:',error.message)}
  }
  let audio
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2()
  function press(event){if(!renderer)return;const rect=root.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(keys)[0];if(hit){hit.object.position.y=motion?1.72:1.75;if(sound){audio??=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.04);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.04)}}}
  root.addEventListener('pointerdown',press);start()
  return()=>{stopped=true;abort.abort();cancelAnimationFrame(frame);observer?.disconnect();root.removeEventListener('pointerdown',press);audio?.close();parts.forEach(p=>{p.geometry.dispose();p.material.map?.dispose();p.material.dispose()});environment?.dispose();renderer?.dispose();renderer?.domElement.remove()}
 },[light,motion,sound,onReady])
 return <div className="studio3d" role="img" aria-label="Interactive studio workstation with seated figure, monitor and mechanical keyboard"><img style={{visibility:ready?'hidden':'visible'}} src={light?'/workstation-light.webp':'/workstation-dark.webp'} alt="Studio workstation"/><div ref={host}/></div>
}
