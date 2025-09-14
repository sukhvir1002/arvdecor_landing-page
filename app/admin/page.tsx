
"use client";
import { useEffect, useState } from "react";
type Theme={id:string;name:string;slug:string;images:string[];priceFrom?:number;shortDesc?:string;isFeatured?:boolean;active?:boolean;whatsIncluded?:string[];upgrades?:{name:string;price:number}[]};
type Category={id:string;title:string;sortOrder?:number;themes:Theme[];active?:boolean;};
type Data={categories:Category[];offers?:any[]};
async function uploadFile(file: File, token: string){
  const fd = new FormData(); fd.append("file", file);
  const res = await fetch("/api/upload", {
    method: "POST",
    headers: { "Authorization": "Bearer " + token },
    body: fd
  });
  if (!res.ok) {
    let message = "Upload failed";
    try { const j = await res.json(); if (j?.error) message = j.error; } catch {}
    throw new Error(message);
  }
  const js = await res.json();
  return js.url as string;
}

export default function AdminPage(){
  const [password,setPassword]=useState(""); const [token,setToken]=useState<string|null>(null);
  const [data,setData]=useState<Data>({categories:[]}); const [selectedCatId,setSelectedCatId]=useState<string>("");
  const [uploads,setUploads]=useState<string[]>([]);
  const load=async()=>{
    const res=await fetch(`/api/themes?v=${Date.now()}`,{cache:"no-store"}); const json=await res.json(); setData(json);
    if(json.categories?.length) setSelectedCatId(json.categories[0].id);
    const u=await fetch(`/api/uploads/list?v=${Date.now()}`,{cache:"no-store"}); if(u.ok){const js=await u.json(); setUploads(js.files||[]);}
  };
  useEffect(()=>{ load(); },[]);
  useEffect(()=>{ const saved=localStorage.getItem("admin_token"); if(saved) setToken(saved); },[]);
  const login=()=>{ if(password.trim()){ setToken(password.trim()); localStorage.setItem("admin_token",password.trim()); } };
  const saveAll=async()=>{
    if(!token) return alert("Not authorized");
    const res=await fetch("/api/themes",{method:"PUT",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},body:JSON.stringify({action:"replaceAll",payload:data})});
    alert(res.ok?"Saved!":"Save failed");
  };
  const addTheme=()=>{
    const idx=data.categories.findIndex(c=>c.id===selectedCatId); if(idx===-1) return;
    const newTheme:Theme={id:"t-"+Math.random().toString(36).slice(2,8),name:"New Theme",slug:"new-theme",images:["/placeholder.jpg"],priceFrom:4999,shortDesc:"Describe this theme...",active:true};
    const copy=structuredClone(data); copy.categories[idx].themes.unshift(newTheme); setData(copy);
  };
  const removeTheme=(themeId:string)=>{
    const idx=data.categories.findIndex(c=>c.id===selectedCatId); if(idx===-1) return;
    const copy=structuredClone(data); copy.categories[idx].themes=copy.categories[idx].themes.filter(t=>t.id!==themeId); setData(copy);
  };
  const updateThemeField=(themeId:string,field:keyof Theme,value:any)=>{
    const idx=data.categories.findIndex(c=>c.id===selectedCatId); if(idx===-1) return;
    const copy=structuredClone(data); const tIdx=copy.categories[idx].themes.findIndex(t=>t.id===themeId); if(tIdx===-1) return;
    (copy.categories[idx].themes[tIdx] as any)[field]=value; setData(copy);
  };
  const addImagesToTheme=async(themeId:string,files:FileList|null)=>{
    if(!files||!token) return;
    const idx=data.categories.findIndex(c=>c.id===selectedCatId); if(idx===-1) return;
    const copy=structuredClone(data); const tIdx=copy.categories[idx].themes.findIndex(t=>t.id===themeId); if(tIdx===-1) return;
    let firstAddedUrl:string|undefined;
    for(const file of Array.from(files)){
      const url=await uploadFile(file,token);
      const withBust=`${url}?v=${Date.now()}`;
      if(!firstAddedUrl) firstAddedUrl=withBust;
      copy.categories[idx].themes[tIdx].images.push(withBust);
    }
    if(firstAddedUrl && copy.categories[idx].themes[tIdx].images[0].includes("/placeholder.jpg")){
      copy.categories[idx].themes[tIdx].images[0]=firstAddedUrl;
    }
    setData(copy);
    const u=await fetch(`/api/uploads/list?v=${Date.now()}`); if(u.ok){ const js=await u.json(); setUploads(js.files||[]); }
  };
  const currentCat=data.categories.find(c=>c.id===selectedCatId);
  if(!token){
    return (<main className="section"><div className="max-w-md mx-auto card p-6"><h1 className="text-2xl font-semibold">Admin Login</h1><p className="text-sm text-gray-600 mt-2">Enter your admin password.</p><input className="border rounded-xl px-3 py-3 mt-4 w-full" type="password" placeholder="Admin Password" value={password} onChange={e=>setPassword(e.target.value)}/><button className="btn-primary mt-4 w-full" onClick={login}>Login</button></div></main>);
  }
  return (
    <main className="section">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">Admin Panel</h1><div className="flex gap-2"><button onClick={saveAll} className="btn-primary">Save All</button><button onClick={()=>{localStorage.removeItem("admin_token");location.reload();}} className="btn-outline">Logout</button></div></div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="card p-4">
          <h3 className="font-semibold mb-2">Categories</h3>
          <ul className="space-y-2">{data.categories.map(c=>(<li key={c.id}><button onClick={()=>setSelectedCatId(c.id)} className={"w-full text-left px-3 py-2 rounded-xl "+(selectedCatId===c.id?"bg-brand text-white":"bg-gray-100")}>{c.title}</button></li>))}</ul>
          <h4 className="font-semibold mt-6 mb-2">Uploaded Files</h4>
          <div className="text-xs text-gray-600">{uploads.length?uploads.map(u=><div key={u} className="truncate">{u}</div>):<div>No uploads yet</div>}</div>
        </aside>
        <section className="md:col-span-3">
          <div className="flex items-center justify-between"><h3 className="text-lg font-semibold">{currentCat?.title}</h3><button onClick={addTheme} className="btn-outline">+ Add Theme</button></div>
          <div className="mt-4 space-y-4">
            {currentCat?.themes.map(t=>(
              <div key={t.id} className="card p-4">
                <div className="grid md:grid-cols-5 gap-3">
                  <div className="md:col-span-2"><label className="text-sm">Name</label><input className="border rounded-xl px-3 py-2 w-full" value={t.name} onChange={e=>updateThemeField(t.id,"name",e.target.value)}/></div>
                  <div><label className="text-sm">Slug</label><input className="border rounded-xl px-3 py-2 w-full" value={t.slug} onChange={e=>updateThemeField(t.id,"slug",e.target.value)}/></div>
                  <div><label className="text-sm">Price From</label><input className="border rounded-xl px-3 py-2 w-full" type="number" value={t.priceFrom??0} onChange={e=>updateThemeField(t.id,"priceFrom",Number(e.target.value))}/></div>
                  <div className="flex items-end"><button className="btn-outline w-full" onClick={()=>removeTheme(t.id)}>Delete</button></div>
                </div>
                <div className="mt-3"><label className="text-sm">Short Description</label><input className="border rounded-xl px-3 py-2 w-full" value={t.shortDesc??""} onChange={e=>updateThemeField(t.id,"shortDesc",e.target.value)}/></div>
                <div className="mt-3"><label className="text-sm">Image URLs (comma separated)</label><input className="border rounded-xl px-3 py-2 w-full" value={t.images.join(",")} onChange={e=>updateThemeField(t.id,"images",e.target.value.split(",").map(s=>s.trim()))}/></div>
                <div className="mt-3"><label className="text-sm">Upload Images (appends, first image auto-updates)</label><input type="file" multiple onChange={e=>addImagesToTheme(t.id, e.target.files)} className="mt-1"/></div>
                <div className="mt-3 grid md:grid-cols-2 gap-3">
                  <div><label className="text-sm">What’s Included (comma)</label><input className="border rounded-xl px-3 py-2 w-full" value={(t.whatsIncluded||[]).join(",")} onChange={e=>updateThemeField(t.id,"whatsIncluded",e.target.value.split(",").map(s=>s.trim()))}/></div>
                  <div><label className="text-sm">Upgrades JSON</label><input className="border rounded-xl px-3 py-2 w-full" placeholder='[{"name":"Neon","price":999}]' value={JSON.stringify(t.upgrades||[])} onChange={e=>{ try{ updateThemeField(t.id,"upgrades", JSON.parse(e.target.value||"[]")); }catch{ /* ignore */ } }}/></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
