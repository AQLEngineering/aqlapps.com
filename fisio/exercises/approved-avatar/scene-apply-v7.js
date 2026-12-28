// Add only after the signed GLB has passed SHA verification and the existing Inês room is ready.
import { SCENES_BY_EXERCISE } from './scene-runtime-v7.js';
import { applySceneCandidate } from './scene-config-v7.js';
export async function applyReviewedScene(T,g,asset,scene,renderer,hemi,key){
 const row=SCENES_BY_EXERCISE[asset.exerciseId];
 const unchanged={applied:false,dispose:()=>{}};
 // No changes to historical assets, unknown IDs, custom avatars, or eight uncertain props.
 if(!row||row.sha256!==asset.sha256||row.preserveOriginalScene)return unchanged;
 const floor=scene.children.find(x=>x.name==='AQL ambiente local · piso');
 if(!floor||!g.parser?.json?.nodes)return unchanged;
 // Preflight exact source identities and mesh cardinality before any material mutation.
 for(const [idx,sig] of Object.entries(row.propSignatures)){
  const n=g.parser.json.nodes[Number(idx)]; if(!n||(n.name??"")!==sig.name||n.mesh!==sig.mesh||n.skin!==undefined)return unchanged;
  const o=await g.parser.getDependency('node',Number(idx));let meshes=0;o?.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh&&m.material&&!Array.isArray(m.material))meshes++;});if(meshes!==1)return unchanged;
 }
 // Same floor plane as 19561 review; leaves asset animation and physical contact untouched.
 const originalY=floor.position.y;floor.position.y=-.002;
 try{const result=await applySceneCandidate(T,g,row,scene,renderer,hemi,key);const map=floor.material.map;return {applied:true,result,dispose:()=>{map?.dispose();}};}
 catch(e){floor.position.y=originalY;throw e;}
}

export function isVerifiedSceneAsset(asset){return Boolean(asset&&SCENES_BY_EXERCISE[asset.exerciseId]?.sha256===asset.sha256);}
