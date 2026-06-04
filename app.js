const SCRIPT_URL='GANTI_DENGAN_WEBAPP_URL';

navigator.mediaDevices.getUserMedia({video:true})
.then(s=>document.getElementById('video').srcObject=s);

function absen(){
navigator.geolocation.getCurrentPosition(async(pos)=>{
const video=document.getElementById('video');
const canvas=document.getElementById('canvas');
canvas.width=video.videoWidth;
canvas.height=video.videoHeight;
canvas.getContext('2d').drawImage(video,0,0);

const foto=canvas.toDataURL('image/jpeg');

const data={
nama:document.getElementById('nama').value,
outlet:document.getElementById('outlet').value,
status:document.getElementById('status').value,
lat:pos.coords.latitude,
lng:pos.coords.longitude,
foto:foto
};

await fetch(SCRIPT_URL,{method:'POST',body:JSON.stringify(data)});
document.getElementById('hasil').innerText='Absensi berhasil dikirim';
});
}