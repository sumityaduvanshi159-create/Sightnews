// Paste your two values from Supabase > Project Settings > API. Never paste the secret / service_role key.
const SB_URL="https://bhutnejhdfapcxgfiylq.supabase.co", SB_KEY="sb_publishable_VaxFXGt37rWXhcn2warMeQ_y4bgzjHH";
async function sightArticles(){
 if(!SB_URL)return [];
 try{
  const r=await fetch(SB_URL+"/rest/v1/articles?status=eq.published&order=updated_at.desc",{headers:{apikey:SB_KEY}});
  if(!r.ok)return [];
  return (await r.json()).map(a=>({...a,photo:/^https:\/\/[^"'<>\s]+$/.test(a.photo||"")?a.photo:""}));
 }catch(x){return []}
}
