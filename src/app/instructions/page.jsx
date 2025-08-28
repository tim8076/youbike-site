import InfoPanel from "../../components/InfoPanel.jsx";
const apiPath = 'https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json'
export default async function Instructions() {
  const res = await fetch(apiPath);
  const youbikeData = await res.json();
  
  return (
    <div className="container pt-6 pb-8 lg:pt-8 lg:pb-11">
      <h1 className="font-bold text-primary text-lg md:text-2xl mb-4 md:mb-8">
        站點資訊
      </h1>
      <InfoPanel data={youbikeData}/>
    </div>
  );
}
