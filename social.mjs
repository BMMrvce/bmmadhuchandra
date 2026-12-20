import {profile} from "./src/content.ts";
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const labels={
 index:['B. M. Madhuchandra',profile.role,'Bengaluru, India'],
 projects:['Projects','Client, educational and personal','B. M. Madhuchandra'],
 hydroguard:['HydroGuard','Device history and service tickets','B. M. Madhuchandra'],
 tantravruksha:['Tantravruksha','Technologies','Selected client websites'],
 patchnova:['PatchNova','Prioritising software updates','B. M. Madhuchandra']
};
const device=readFileSync("assets/dispenser.svg").toString().replace('<svg ','<svg x="760" y="54" width="390" height="522" ');
for (const [id,[h,a,b]] of Object.entries(labels)){
 const image = id==="hydroguard"?device:'<image x="699" y="120" width="485" height="368" href="data:image/png;base64,'+execFileSync("magick",["assets/bengaluru.webp","-resize","960x","png:-"],{maxBuffer:4000000}).toString("base64")+'" style="mix-blend-mode:multiply"/>';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
 <rect width="1200" height="630" fill="#f8f8f5"/>
 <g font-family="Inter,Arial,sans-serif" fill="#161b25"><text x="68" y="94" font-size="44" font-weight="bold" letter-spacing="-3">BMM<tspan fill="#214ac4">.</tspan></text>
 <text x="68" y="275" font-size="63" letter-spacing="-3" font-weight="bold">${h}</text>
 <text x="68" y="344" font-size="36" letter-spacing="-1.4" fill="#214ac4">${a}</text>
 <text x="68" y="403" font-size="30" fill="#465164">${b}</text></g>
 <path d="M68 493h602" stroke="#a9b1ba"/>
 <text x="68" y="548" font-size="22" font-family="monospace" fill="#465164">bmmadhuchandra.dev</text>${image}</svg>`;
 writeFileSync("social.svg",svg);
 execFileSync("inkscape",["social.svg","--export-filename=assets/cover-"+id+".png"]);
}
unlinkSync("social.svg");
