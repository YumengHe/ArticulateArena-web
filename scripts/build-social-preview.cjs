// Re-layout the existing video poster using SVG viewports; do not synthesize research imagery.
// Run with Node.js and sharp installed: node scripts/build-social-preview.cjs
const fs=require('fs'),path=require('path'),sharp=require('sharp');
const root=path.resolve(__dirname,'..');
const image='data:image/jpeg;base64,'+fs.readFileSync(path.join(root,'static/images/video_poster.jpg')).toString('base64');
const boxes=[
 {x:75,y:265,w:225,h:270,view:'285 575 170 235'},
 {x:405,y:250,w:92,h:290,view:'710 535 100 330'},
 {x:615,y:328,w:250,h:152,view:'1010 655 300 165'},
 {x:940,y:255,w:190,h:285,view:'1450 565 190 290'}
];
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<title>ArticulateArena social sharing preview</title>
<desc>Four original objects from the project video, arranged below the paper title.</desc>
<rect width="1200" height="630" fill="white"/>
<text x="600" y="105" text-anchor="middle" fill="#202020" font-family="Georgia, Times New Roman, serif" font-size="66" font-weight="700">ArticulateArena</text>
<text x="600" y="159" text-anchor="middle" fill="#3d3d3d" font-family="Georgia, Times New Roman, serif" font-size="34">A Metric for Articulated Kinematics</text>
<path d="M530 190H670" stroke="#c2a052" stroke-width="4"/>
${boxes.map(b=>`<svg x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" viewBox="${b.view}" preserveAspectRatio="xMidYMid meet" overflow="hidden"><image href="${image}" width="1920" height="1080"/></svg>`).join('\n')}
</svg>`;
sharp(Buffer.from(svg)).jpeg({quality:94,mozjpeg:true}).toFile(path.join(root,'static/images/ArticulateArena_og.jpg')).then(()=>console.log('Created 1200 × 630 sharing image from the original poster.'));
