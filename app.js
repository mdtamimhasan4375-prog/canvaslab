
/* CanvasLab shared logic: theme, accounts (salted SHA-256 hash only), data, helpers */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('cl_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('cl_'+k,JSON.stringify(v))}};
const taka=n=>'৳'+Number(n).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}
function applyTheme(){document.documentElement.dataset.theme=store.get('theme','light')}
applyTheme();
function toggleTheme(){store.set('theme',store.get('theme','light')==='dark'?'light':'dark');applyTheme();toast(store.get('theme')==='dark'?'Dark theme on':'Light theme on')}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+'::'+pw);const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const users=()=>store.get('users',[]), session=()=>store.get('session',null);
function currentUser(){const s=session();return s?users().find(u=>u.email===s)||null:null}
function requireLogin(){if(!currentUser()){toast('Please log in first');setTimeout(()=>location.href='login.html',700);return false}return true}
function logout(){store.set('session',null);toast('Logged out. Keep creating!');setTimeout(()=>location.href='index.html',600)}
function openModal(html){closeModal();const bg=document.createElement('div');bg.className='modal-bg';bg.id='modal-bg';bg.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`;bg.addEventListener('click',e=>{if(e.target===bg)closeModal()});document.body.appendChild(bg)}
function closeModal(){const m=$('#modal-bg');if(m)m.remove()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const NAV=[['index.html','Home'],['courses.html','Courses'],['instructors.html','Instructors'],['gallery.html','Gallery'],['studio.html','Studio'],['events.html','Exhibitions']];
function chrome(){
  const page=location.pathname.split('/').pop()||'index.html';const u=currentUser();
  const h=document.createElement('header');h.className='site';
  h.innerHTML=`<div class="wrap nav"><a class="logo" href="index.html">Canvas<span>Lab</span><small>Art & Design School · Dhaka</small></a>
  <nav class="main">${NAV.map(([f,l])=>`<a href="${f}" class="${f===page?'active':''}">${l}</a>`).join('')}</nav>
  <button class="icon-btn" onclick="toggleTheme()" title="Toggle theme" aria-label="Toggle theme">◐</button>
  ${u?`<a class="btn small" href="dashboard.html">My Dashboard</a><button class="btn small ghost" onclick="logout()">Log out</button>`
     :`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="trial.html">Free trial class</a>`}</div>`;
  document.body.prepend(h);
  const f=document.createElement('footer');f.className='site';
  f.innerHTML=`<div class="wrap"><div class="foot-grid">
  <div><a class="logo" href="index.html">Canvas<span>Lab</span></a>
  <p>Dhaka's hands-on art & design school — drawing to UI/UX, pottery to photography. Small studio classes, working-artist instructors and a gallery wall for every student.</p>
  <p>House 22, Road 7, Banani, Dhaka 1213<br>+880 1812-345678 · hello@canvaslab.example</p></div>
  <div><h4>Learn</h4><ul><li><a href="courses.html">All courses</a></li><li><a href="instructors.html">Instructors</a></li><li><a href="pricing.html">Tuition plans</a></li><li><a href="trial.html">Free trial class</a></li></ul></div>
  <div><h4>School</h4><ul><li><a href="about.html">About us</a></li><li><a href="gallery.html">Student gallery</a></li><li><a href="studio.html">Studio tools</a></li><li><a href="events.html">Exhibitions</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  <div><h4>Account</h4><ul><li><a href="signup.html">Create account</a></li><li><a href="login.html">Log in</a></li><li><a href="forgot.html">Forgot password</a></li><li><a href="dashboard.html">Dashboard</a></li></ul></div>
  </div><hr style="border-color:#4a3a28"><p>© 2026 CanvasLab Art & Design School. Open Saturday–Thursday, 9 AM – 9 PM. Materials are included in every studio class and trial classes are always free.</p></div>`;
  document.body.appendChild(f);
}
document.addEventListener('DOMContentLoaded',chrome);
/* ---------- data ---------- */
const COURSES=[
{id:'drawing',name:'Drawing Foundations',cat:'Fine Art',level:'Beginner',ages:'Age 8+',ageMin:8,mode:'Studio + Online',weeks:8,fee:3500,rating:4.9,reviews:428,img:'images/drawing.jpg',desc:'See like an artist — line, proportion, light and shadow. Pencil, charcoal and ink studies from observation, ending in a framed still life.',curr:['Line quality and contour drawing','Proportion and measuring with the pencil','Light, shadow and tonal values','Perspective: one and two point','Charcoal portrait study','Final framed still-life project']},
{id:'painting',name:'Oil & Acrylic Painting',cat:'Fine Art',level:'All levels',ages:'Age 12+',ageMin:12,mode:'Studio',weeks:10,fee:5200,rating:4.9,reviews:356,img:'images/painting.jpg',desc:'Colour mixing, layering and composition on real canvas. Paint landscapes, portraits and abstracts with a working painter beside your easel.',curr:['Colour wheel and mixing neutrals','Underpainting and blocking in','Wet-on-wet and glazing techniques','Composition and focal points','Painting from photo and from life','Gallery-ready finishing and varnish']},
{id:'watercolor',name:'Watercolour Studio',cat:'Fine Art',level:'Beginner',ages:'Age 9+',ageMin:9,mode:'Studio + Online',weeks:6,fee:3200,rating:4.8,reviews:294,img:'images/watercolor.jpg',desc:'Transparent washes, wet-on-wet blooms and crisp dry-brush detail — the luminous medium, taught step by step with weekly paintings.',curr:['Paper, brushes and pigment behaviour','Flat, graded and variegated washes','Wet-on-wet skies and water','Masking, lifting and dry brush','Botanical and landscape studies','A finished watercolour series']},
{id:'graphic',name:'Graphic Design Essentials',cat:'Design',level:'Beginner',ages:'Age 14+',ageMin:14,mode:'Studio + Online',weeks:10,fee:6500,rating:4.9,reviews:512,img:'images/graphic.jpg',desc:'Typography, layout and brand identity with professional tools. Design posters, logos and a complete brand kit for a real brief.',curr:['Design principles: hierarchy, balance, contrast','Typography pairing and type systems','Logo design and vector craft','Poster and social-media design','Brand identity project','Portfolio presentation']},
{id:'uiux',name:'UI/UX Design with Figma',cat:'Design',level:'Intermediate',ages:'Age 16+',ageMin:16,mode:'Online + Studio',weeks:12,fee:9500,rating:5.0,reviews:467,img:'images/uiux.jpg',desc:'From wireframes to a clickable app prototype — user research, design systems and usability testing, ending in a portfolio case study.',curr:['UX research and user journeys','Wireframing and information architecture','Figma components and auto-layout','Design systems and tokens','Prototyping and micro-interactions','Usability testing and case-study writing']},
{id:'digital',name:'Digital Illustration',cat:'Design',level:'All levels',ages:'Age 12+',ageMin:12,mode:'Studio + Online',weeks:8,fee:5800,rating:4.8,reviews:341,img:'images/digital.jpg',desc:'Draw on a tablet like a pro — brushes, layers, colour and character design for books, games and social media.',curr:['Tablet setup and brush control','Sketching and clean line art','Flat colour, shading and lighting','Character design fundamentals','Backgrounds and composition','Publishing-ready export']},
{id:'pottery',name:'Pottery & Ceramics',cat:'Craft',level:'Beginner',ages:'Age 10+',ageMin:10,mode:'Studio',weeks:8,fee:5500,rating:5.0,reviews:389,img:'images/pottery.jpg',desc:'Centre clay on the wheel, throw bowls and vases, trim, glaze and fire. Take home a shelf of your own handmade ceramics.',curr:['Wedging and centring clay','Throwing cylinders, bowls and vases','Trimming and adding handles','Hand-building: pinch, coil, slab','Glazing and kiln firing','Your finished ceramic set']},
{id:'sculpture',name:'Sculpture & Clay Modelling',cat:'Craft',level:'All levels',ages:'Age 12+',ageMin:12,mode:'Studio',weeks:10,fee:6000,rating:4.8,reviews:203,img:'images/sculpture.jpg',desc:'Build form in clay — anatomy, armature and surface. Model a portrait bust and smaller studies with a sculptor guiding your hands.',curr:['Clay types and armature building','Blocking out mass and proportion','Facial anatomy and features','Surface texture and tools','Hollowing and drying safely','Exhibition finishing']},
{id:'calligraphy',name:'Calligraphy & Lettering',cat:'Craft',level:'Beginner',ages:'Age 10+',ageMin:10,mode:'Studio + Online',weeks:6,fee:3000,rating:4.9,reviews:276,img:'images/calligraphy.jpg',desc:'Dip pen, brush pen and Bangla letterforms — beautiful writing for cards, invitations, journals and logos.',curr:['Grip, posture and basic strokes','Lowercase and capital alphabets','Bangla lettering styles','Flourishes and composition','Envelope and invitation design','A finished lettering piece']},
{id:'photo',name:'Photography & Visual Storytelling',cat:'Media',level:'All levels',ages:'Age 13+',ageMin:13,mode:'Studio + Field',weeks:8,fee:6200,rating:4.9,reviews:318,img:'images/photo.jpg',desc:'Master your camera and your eye — exposure, composition, portrait and street photography with weekly photo walks around Dhaka.',curr:['Exposure triangle in practice','Composition and visual language','Portrait lighting with one light','Street and documentary ethics','Editing workflow','Your photo series and print']},
{id:'kids',name:'Kids Art Club (Ages 5–10)',cat:'Kids',level:'Beginner',ages:'Age 5–10',ageMin:5,mode:'Studio',weeks:12,fee:2800,rating:5.0,reviews:534,img:'images/kids.jpg',desc:'Painting, collage, clay and big joyful messes — a weekly art club that builds confidence, fine motor skills and imagination.',curr:['Colour mixing adventures','Drawing animals and people','Collage and printmaking','Clay and 3D building','Famous artists for kids','Term-end family exhibition']},
{id:'portfolio',name:'Portfolio & Art School Prep',cat:'Design',level:'Advanced',ages:'Age 15+',ageMin:15,mode:'Studio + Online',weeks:12,fee:8500,rating:4.9,reviews:187,img:'images/splash.jpg',desc:'Build a standout portfolio for art school, design jobs and freelancing — with one-to-one reviews and a public showcase.',curr:['Portfolio audit and goal setting','Observational drawing intensive','Personal project development','Sketchbook practice','Photographing and presenting work','Mock interviews and showcase']}];
const INSTRUCTORS=[
{id:'nasrin',name:'Nasrin Akter',field:'Painting',exp:14,rating:5.0,reviews:342,fee:5200,edu:'MFA Painting, Faculty of Fine Arts, University of Dhaka',bio:'Exhibiting painter whose landscapes hang in galleries across Dhaka and Kolkata. Nasrin teaches colour the way chefs teach taste — by mixing, testing and trusting your eye.',slots:['Sat 10:00 AM','Sat 2:00 PM','Sun 4:00 PM','Tue 5:00 PM','Thu 6:00 PM']},
{id:'arif',name:'Arif Chowdhury',field:'UI/UX Design',exp:9,rating:5.0,reviews:401,fee:9500,edu:'Lead Product Designer, ex-fintech & agency',bio:'Arif has shipped apps used by millions and mentors designers into product roles. His Figma classes are half design craft, half career coaching — portfolio reviews included.',slots:['Sat 3:00 PM','Sun 11:00 AM','Mon 7:00 PM','Wed 7:00 PM','Fri 4:00 PM']},
{id:'shirin',name:'Shirin Sultana',field:'Pottery & Ceramics',exp:11,rating:5.0,reviews:298,fee:5500,edu:'Ceramics, Shilpakala Academy',bio:'Studio potter with her own kiln and a waiting list for her tableware. Shirin believes every wobbly first bowl is beautiful — and by week eight, yours will be too.',slots:['Sat 11:00 AM','Sun 3:00 PM','Tue 4:00 PM','Thu 5:00 PM']},
{id:'tanvir',name:'Tanvir Rahman',field:'Drawing & Sculpture',exp:12,rating:4.9,reviews:226,fee:4800,edu:'BFA Sculpture, University of Dhaka',bio:'Sculptor and draughtsman who teaches seeing before style. Tanvir runs our life-drawing evenings and the portrait-bust studio.',slots:['Sat 4:00 PM','Sun 5:00 PM','Mon 5:00 PM','Wed 6:00 PM']},
{id:'priya',name:'Priya Das',field:'Graphic Design',exp:8,rating:4.9,reviews:365,fee:6500,edu:'Brand designer, 120+ identities shipped',bio:'Priya designs brands for startups and restaurants across Bangladesh. Her students leave with a real brand kit, a poster series and the confidence to charge for design.',slots:['Sat 1:00 PM','Sun 2:00 PM','Tue 7:00 PM','Fri 3:00 PM']},
{id:'imran',name:'Imran Kabir',field:'Photography',exp:10,rating:4.9,reviews:254,fee:6200,edu:'Documentary photographer, published internationally',bio:'Imran walks Old Dhaka with a camera every Friday and teaches students to do the same — patiently, ethically and with a strong sense of story.',slots:['Sat 8:00 AM','Sun 9:00 AM','Wed 5:00 PM','Fri 8:00 AM']},
{id:'farhana',name:'Farhana Yasmin',field:'Watercolour & Calligraphy',exp:9,rating:4.9,reviews:311,fee:3400,edu:'Watercolour artist & lettering designer',bio:'Farhana paints botanical watercolours and letters wedding invitations by hand. Gentle, precise and endlessly encouraging with beginners.',slots:['Sat 10:30 AM','Sun 12:00 PM','Mon 4:00 PM','Thu 4:00 PM']},
{id:'rakib',name:'Rakib Hasan',field:'Digital Illustration & Kids Art',exp:7,rating:4.8,reviews:289,fee:5000,edu:'Illustrator for children\u2019s books & games',bio:'Rakib illustrates picture books and runs our loudest, happiest classes — Kids Art Club on Saturdays and digital illustration for teens and adults.',slots:['Sat 9:00 AM','Sat 12:00 PM','Sun 4:00 PM','Tue 6:00 PM','Thu 7:00 PM']}];
const PLANS=[
{id:'explorer',name:'Explorer',monthly:2800,term:7560,pop:false,feats:['4 group studio classes a month','All materials included','Studio tools & palette generator','Term exhibition invitation','Monthly progress note']},
{id:'creator',name:'Creator',monthly:4800,term:12960,pop:true,feats:['8 studio classes a month','All materials + your own sketchbook','Free trial of any other course','Gallery wall space for your work','Portfolio review every term','Pause anytime with 1 week notice']},
{id:'master',name:'Master Studio',monthly:8500,term:22950,pop:false,feats:['Unlimited studio access (9 AM–9 PM)','Weekly one-to-one mentoring','Kiln, darkroom & tablet priority','Exhibition & art-fair coaching','Freelance & art-school guidance']}];
const EVENTS=[
{id:'winter-show',title:'Winter Student Exhibition 2026',type:'Exhibition',date:'2026-12-28',time:'4:00 PM',venue:'CanvasLab Gallery, Banani',price:0,img:'images/gallery.jpg',desc:'Over 180 works from this term — paintings, ceramics, photographs and design portfolios. Families and collectors welcome; several pieces are for sale.'},
{id:'pottery-night',title:'Pottery & Chai Night',type:'Workshop',date:'2027-01-08',time:'6:30 PM',venue:'Ceramics Studio, CanvasLab',price:1200,img:'images/pottery.jpg',desc:'A relaxed Friday evening on the wheel with Shirin Sultana — clay, glaze and firing included, chai on the house. Your pieces are ready in two weeks.'},
{id:'portfolio-review',title:'Portfolio Review Day',type:'Masterclass',date:'2027-01-15',time:'11:00 AM',venue:'Design Studio, CanvasLab',price:600,img:'images/graphic.jpg',desc:'Bring your portfolio for a 20-minute one-to-one review with Arif Chowdhury and Priya Das — art school, design jobs and freelance positioning.'},
{id:'kids-expo',title:'Kids Art Club Family Expo',type:'Exhibition',date:'2027-01-22',time:'10:00 AM',venue:'CanvasLab Gallery, Banani',price:0,img:'images/kids.jpg',desc:'Our youngest artists (ages 5–10) exhibit a term of paintings, collages and clay creatures. Grandparents especially welcome.'},
{id:'photo-walk',title:'Old Dhaka Photo Walk',type:'Workshop',date:'2027-01-29',time:'7:00 AM',venue:'Meet at CanvasLab, Banani',price:900,img:'images/photo.jpg',desc:'Sunrise street photography with Imran Kabir through Old Dhaka lanes, ending with a group critique over breakfast. Any camera, including phones.'},
{id:'watercolor-brunch',title:'Watercolour Brunch: Botanicals',type:'Workshop',date:'2027-02-05',time:'10:30 AM',venue:'Sun Studio, CanvasLab',price:1500,img:'images/watercolor.jpg',desc:'Paint leaves and flowers with Farhana Yasmin, with brunch, materials and a framed finished piece to take home.'}];
const WORKS=[
{id:'w1',title:'Monsoon over the Buriganga',artist:'Ruma Khatun',cat:'Painting',img:'images/work-color.jpg',likes:214,note:'Acrylic on canvas, Oil & Acrylic Painting, term 3'},
{id:'w2',title:'City Geometry No. 4',artist:'Dev Sarker',cat:'Painting',img:'images/work-orange.jpg',likes:167,note:'Acrylic on board, Drawing Foundations graduate'},
{id:'w3',title:'Deep Water Study',artist:'Maliha Noor',cat:'Watercolour',img:'images/work-blue.jpg',likes:198,note:'Watercolour on cotton paper, Watercolour Studio'},
{id:'w4',title:'Charcoal Weather',artist:'Arman Hossain',cat:'Drawing',img:'images/work-mono.jpg',likes:143,note:'Charcoal on paper, Portfolio Prep'},
{id:'w5',title:'First Splash',artist:'Kids Art Club, age 7',cat:'Kids',img:'images/splash.jpg',likes:321,note:'Poster colour on paper, Kids Art Club'},
{id:'w6',title:'Studio Wall, Banani',artist:'CanvasLab students',cat:'Exhibition',img:'images/gallery.jpg',likes:256,note:'Winter Exhibition 2025, main gallery'},
{id:'w7',title:'Brushes at Rest',artist:'Farhana Yasmin (instructor)',cat:'Painting',img:'images/brushes.jpg',likes:189,note:'Studio still life, Watercolour Studio'},
{id:'w8',title:'Pencil Rainbow',artist:'Nusrat Jahan',cat:'Drawing',img:'images/pencils.jpg',likes:176,note:'Coloured pencil, Drawing Foundations'},
{id:'w9',title:'Easel Corner',artist:'Nasrin Akter (instructor)',cat:'Exhibition',img:'images/studio2.jpg',likes:231,note:'The north-light studio, CanvasLab Banani'}];
function courseCard(c){
  const favs=store.get('favCourses',[]);
  return `<article class="card"><div class="photo"><img src="${c.img}" alt="${c.name} at CanvasLab">
  <button class="fav ${favs.includes(c.id)?'on':''}" onclick="toggleFavCourse('${c.id}',this)" title="Save course" aria-label="Save course">♥</button></div>
  <div class="body"><div class="row"><span class="badge">${c.cat}</span><span class="badge teal">${c.level}</span><span class="badge violet">${c.weeks} weeks</span></div>
  <h3>${c.name}</h3><p class="muted">${c.desc}</p>
  <div class="meta"><span>★ ${c.rating} (${c.reviews} reviews)</span><span>${c.ages}</span><span>${c.mode}</span></div>
  <div class="row" style="margin-top:auto"><span class="price">${taka(c.fee)}<small>/month</small></span><span class="spacer"></span>
  <button class="btn small ghost" onclick="showCurriculum('${c.id}')">Curriculum</button>
  <a class="btn small" href="trial.html?course=${c.id}">Free trial</a></div></div></article>`;
}
function toggleFavCourse(id,btn){let f=store.get('favCourses',[]);if(f.includes(id)){f=f.filter(x=>x!==id);btn&&btn.classList.remove('on');toast('Removed from favourites')}else{f.push(id);btn&&btn.classList.add('on');toast('Saved to favourites ♥')}store.set('favCourses',f);if(window.refreshFavs)refreshFavs()}
function showCurriculum(id){const c=COURSES.find(x=>x.id===id);if(!c)return;
  openModal(`<img class="head" src="${c.img}" alt="${c.name}"><h2>${c.name}</h2>
  <div class="row"><span class="badge">${c.cat}</span><span class="badge teal">${c.level}</span><span class="badge violet">${c.weeks}-week course</span><span class="badge coral">${c.ages}</span><span class="badge coral">${c.mode}</span></div>
  <p>${c.desc}</p><h3>Week-by-week journey</h3><ol>${c.curr.map(x=>`<li>${x}</li>`).join('')}</ol>
  <p><strong>Tuition:</strong> ${taka(c.fee)}/month, materials included · ★ ${c.rating} from ${c.reviews} student reviews</p>
  <div class="row"><a class="btn" href="trial.html?course=${c.id}">Book a free trial class</a><button class="btn ghost" onclick="closeModal()">Close</button></div>`)}
function initials(name){return name.split(' ').map(w=>w[0]).slice(0,2).join('')}
function fmtDate(d){return new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
