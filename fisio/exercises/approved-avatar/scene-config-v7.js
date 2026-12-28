// Review-only AQL room and prop template. All files and clinical movement untouched.
export async function applySceneCandidate(T,g,row,scene,renderer,hemi,key){
  const changed=[],geometry=[]; const roots=new Set();
  for(const [index,s] of Object.entries(row.styles)){
    const o=await g.parser.getDependency('node',Number(index));
    if(!o)throw Error('Missing prop '+index);
    o.traverse(mesh=>{if(!mesh.isMesh||mesh.isSkinnedMesh)return;if(roots.has(mesh))throw Error('Duplicate prop '+index);roots.add(mesh);
      const old=mesh.material;mesh.material=old.clone();mesh.material.color.set(s.color);mesh.material.metalness=s.metalness;mesh.material.roughness=s.roughness;if(s.kind==='wall'){mesh.material.color.set('#f5eee7');mesh.material.map=null;}mesh.material.needsUpdate=true;changed.push(Number(index));
      // For non-contact, seated chair legs only: refine square rods into thinner rounded metal.
      // The seat, back, feet/contact surfaces and node transforms stay byte-for-byte unchanged.
      if(row.geometry==='seated-chair-soft'&&/^(Perna(_\d+)?|Travessa(_| )lateral)/i.test(mesh.name)){
        const p=mesh.geometry.attributes.position,source=p.array;mesh.geometry.computeBoundingBox();const b=mesh.geometry.boundingBox,size=b.getSize(new T.Vector3()),center=b.getCenter(new T.Vector3());
        if(size.y>size.x*4&&size.y>size.z*4){const copy=mesh.geometry.clone(),a=copy.attributes.position;for(let i=0;i<a.count;i++){const x=(a.getX(i)-center.x)/(size.x/2),z=(a.getZ(i)-center.z)/(size.z/2);a.setXYZ(i,center.x+x*(size.x/2)*Math.sqrt(Math.max(.1,1-z*z/2))*.83,a.getY(i),center.z+z*(size.z/2)*Math.sqrt(Math.max(.1,1-x*x/2))*.83);}copy.computeVertexNormals();copy.computeBoundingBox();if(Math.abs(copy.boundingBox.min.y-b.min.y)>1e-6||Math.abs(copy.boundingBox.max.y-b.max.y)>1e-6)throw Error('Support endpoints changed');mesh.geometry=copy;geometry.push(Number(index));}
      }
    });
  }
  if(changed.length!==Object.keys(row.styles).length)throw Error('Prop counts mismatch '+row.id+' '+changed.length+'/'+Object.keys(row.styles).length);
  scene.background=new T.Color('#f5eee7');const floor=scene.children.find(x=>x.name==='AQL ambiente local · piso');if(!floor)throw Error('Floor missing');
  const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),a=ctx.createImageData(256,256);let seed=12731;for(let j=0;j<a.data.length;j+=4){seed=(Math.imul(seed,1664525)+1013904223)|0;let v=((seed>>>0)/4294967296-.5)*3;for(let k=0;k<3;k++)a.data[j+k]=[202,195,186][k]+v;a.data[j+3]=255;}ctx.putImageData(a,0,0);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(14,14);floor.material.map?.dispose();floor.material.map=texture;floor.material.needsUpdate=true;key.shadow.intensity=.34;
  return {changed,geometry,room:true};
}
